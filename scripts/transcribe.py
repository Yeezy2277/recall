#!/usr/bin/env python3
"""Transcribe a pronunciation recording locally and flag low-confidence words.

Used by the /pronunciation skill. Runs faster-whisper on this machine, so the
recording never leaves it; only the first run downloads the model.

    python3 scripts/transcribe.py languages/audio/take.m4a --lang fr
    python3 scripts/transcribe.py languages/audio/take.m4a --lang de --json

Setup (once):  python3 -m pip install --user faster-whisper
"""

from __future__ import annotations

import argparse
import json
import sys
from pathlib import Path

LANGS = ("en", "fr", "de", "es", "pt")
MODELS = ("tiny", "base", "small", "medium", "large-v3")


def parse_args(argv: list[str]) -> argparse.Namespace:
    p = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    p.add_argument("audio", type=Path, help="path to the recording (m4a, mp3, wav, ogg, webm)")
    p.add_argument("--lang", choices=LANGS, required=True, help="language the speaker intended")
    p.add_argument(
        "--model",
        choices=MODELS,
        default="small",
        help="whisper size; small is the floor for useful word probabilities (default: small)",
    )
    p.add_argument(
        "--threshold",
        type=float,
        default=0.6,
        help="words below this probability are flagged (default: 0.6)",
    )
    p.add_argument("--json", action="store_true", help="print machine-readable JSON")
    return p.parse_args(argv)


def main(argv: list[str]) -> int:
    args = parse_args(argv)

    if not args.audio.is_file():
        print(f"error: no such file: {args.audio}", file=sys.stderr)
        return 2
    if not 0.0 < args.threshold < 1.0:
        print("error: --threshold must be between 0 and 1", file=sys.stderr)
        return 2

    try:
        from faster_whisper import WhisperModel
    except ImportError:
        print(
            "error: faster-whisper is not installed.\n"
            "  install it with: python3 -m pip install --user faster-whisper\n"
            "  (the first transcription then downloads the model, ~0.5 GB for 'small')",
            file=sys.stderr,
        )
        return 3

    # int8 on CPU keeps it usable on a laptop without a GPU.
    model = WhisperModel(args.model, device="cpu", compute_type="int8")

    # Force the intended language: auto-detect would "help" by switching to
    # Russian on a heavy accent, which hides exactly the errors we want to see.
    # No initial prompt and no VAD trimming of short words for the same reason.
    segments, info = model.transcribe(
        str(args.audio),
        language=args.lang,
        word_timestamps=True,
        beam_size=5,
        condition_on_previous_text=False,
    )

    words: list[dict] = []
    text_parts: list[str] = []
    for seg in segments:
        text_parts.append(seg.text.strip())
        for w in seg.words or []:
            words.append(
                {
                    "word": w.word.strip(),
                    "start": round(w.start, 2),
                    "end": round(w.end, 2),
                    "p": round(w.probability, 3),
                }
            )

    flagged = [w for w in words if w["p"] < args.threshold]
    mean_p = round(sum(w["p"] for w in words) / len(words), 3) if words else None
    result = {
        "file": str(args.audio),
        "language": args.lang,
        "model": args.model,
        "duration_s": round(info.duration, 2),
        "text": " ".join(text_parts),
        "mean_p": mean_p,
        "threshold": args.threshold,
        "flagged": flagged,
        "words": words,
    }

    if args.json:
        json.dump(result, sys.stdout, ensure_ascii=False, indent=2)
        print()
        return 0

    print(f"Transcript ({args.lang}, {result['duration_s']} s, model {args.model}):")
    print(f"  {result['text'] or '(nothing recognized)'}")
    print(f"\nWords: {len(words)} · mean probability: {mean_p if mean_p is not None else '-'}")
    if flagged:
        print(f"Below {args.threshold}:")
        for w in flagged:
            print(f"  {w['start']:>6.2f}s  {w['word']:<20} p={w['p']:.2f}")
    else:
        print(f"No words below {args.threshold}.")
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
