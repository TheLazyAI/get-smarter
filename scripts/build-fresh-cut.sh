#!/bin/sh
# Build fresh cut using real narration (clips/rough_cut_v3.wav),
# Frame 003 (live collision avoidance), Frame 005 (3-chat cold start),
# and Grok setup.
set -eu

ROOT=$(CDPATH= cd -- "$(dirname "$0")/.." && pwd)
MEDIA=/Users/maryann/getsmarter_video
FF="$MEDIA/.venv/lib/python3.14/site-packages/imageio_ffmpeg/binaries/ffmpeg-macos-x86_64-v7.1"
OUT="$ROOT/build_output/getsmarter_fresh_cut.mp4"
WORK="$ROOT/build_output/fresh_work"

FONT="build_output/Arial.ttf"
AUDIO="$MEDIA/clips/rough_cut_v3.wav"
LOGO="$MEDIA/assets/get-smarter-logo.png"
CHARACTER="$MEDIA/assets/get-smarter-character.png"
SHOT1="$MEDIA/assets/screenshots/coldstart-01-explore.png"
FRAME003="/Users/maryann/.gemini/antigravity-ide/scratch/rec1_frame_003.png"
FRAME005="/Users/maryann/.gemini/antigravity-ide/scratch/rec2_frame_005.png"

mkdir -p "$WORK/texts"

txt() {
  file="$WORK/texts/$1.txt"
  shift
  printf "%s" "$*" > "$file"
  echo "$file"
}

txt t1 "COLD START"
txt t2 "One word: hello"
txt t3 "13 files"
txt t4 "understood instantly"
txt t5 "0 changed"
txt t6 "before approval"
txt t7 "Fresh chat. Cleared history."

txt t8 "> agent output streaming..."
txt t9 "> changing files mid-flight..."
txt t10 "> installing unapproved dependencies..."
txt t11 "WHAT ARE YOU DOING?"
txt t12 "STOP."
txt t13 "Just... just stop."

txt t14 "INTRODUCING CODEX"
txt t15 "TO CLAUDE"
txt t16 "\"Go ask Grok how agents talk about each other...\""
txt t17 "Grok did NOT disappoint."
txt t18 "WILL THEY GET ALONG..."
txt t19 "OR DESTROY MY CODEBASE?"

txt t20 "REAL UNFILTERED EVIDENCE: LIVE CONCURRENT AGENTS"
txt t21 "CLAUDE: \"Stopping here — live session editing...\""
txt t22 "\"I backed off my edit rather than race it.\""
txt t23 "CODEX (GPT-5.6):"
txt t24 "\"I will preserve Claude's active changes.\""

txt t25 "THREE-CHAT COLD START TEST"
txt t26 "GEMINI + CLAUDE + CODEX (GPT-5.6)"
txt t27 "Same prompt in 3 fresh sessions — 1 shared project briefing. Zero manual copy-pasting."

txt t28 "GET SMARTER ARCHITECTURE"
txt t29 "AGENTS.md"
txt t30 "CURRENT_TASK.md"
txt t31 "okf/coordination/"
txt t32 "PREVIEW FIRST · BOUNDED · REVERSIBLE"

txt t33 "GET SMARTER"
txt t34 "Give it the briefing before it touches the code."
txt t35 "github.com/TheLazyAI/get-smarter"
txt t36 "OpenAI Build Week 2026"

encode() {
  output=$1
  shift
  "$FF" -y -loglevel error "$@" -an -c:v libx264 -preset medium -crf 17 -pix_fmt yuv420p -r 30 "$output"
}

echo "Encoding Clip 01: Cold Open (0:00-0:22.64)..."
encode "$WORK/01.mp4" -loop 1 -i "$SHOT1" -t 22.64 -vf "
scale=1920:1080:force_original_aspect_ratio=decrease,pad=1920:1080:(ow-iw)/2:(oh-ih)/2:color=0x001f27,
drawbox=x=0:y=0:w=500:h=1080:color=0xF2F1ED@0.97:t=fill,
drawtext=textfile=$WORK/texts/t1.txt:fontfile=$FONT:fontsize=44:fontcolor=0x151515:x=58:y=90,
drawtext=textfile=$WORK/texts/t2.txt:fontfile=$FONT:fontsize=34:fontcolor=0x4A4A4A:x=60:y=195,
drawtext=textfile=$WORK/texts/t3.txt:fontfile=$FONT:fontsize=58:fontcolor=0x151515:x=60:y=290:enable='gte(t,2.0)',
drawtext=textfile=$WORK/texts/t4.txt:fontfile=$FONT:fontsize=31:fontcolor=0x6C5CE7:x=62:y=363:enable='gte(t,2.0)',
drawtext=textfile=$WORK/texts/t5.txt:fontfile=$FONT:fontsize=58:fontcolor=0x151515:x=60:y=490:enable='gte(t,6.0)',
drawtext=textfile=$WORK/texts/t6.txt:fontfile=$FONT:fontsize=31:fontcolor=0x6C5CE7:x=62:y=563:enable='gte(t,6.0)',
drawbox=x=58:y=680:w=370:h=4:color=0x6C5CE7:t=fill,
drawtext=textfile=$WORK/texts/t7.txt:fontfile=$FONT:fontsize=28:fontcolor=0x333333:x=60:y=720
"

echo "Encoding Clip 02: Stacking Panic & Stop (0:22.64-0:41.24)..."
encode "$WORK/02.mp4" -f lavfi -i "color=c=0x111118:s=1920x1080:r=30" -t 18.6 -vf "
drawtext=textfile=$WORK/texts/t8.txt:fontfile=$FONT:fontsize=36:fontcolor=0x888899:x=100:y=320,
drawtext=textfile=$WORK/texts/t9.txt:fontfile=$FONT:fontsize=36:fontcolor=0xA0A0B0:x=100:y=390:enable='gte(t,1.5)',
drawtext=textfile=$WORK/texts/t10.txt:fontfile=$FONT:fontsize=36:fontcolor=0xB0B0C0:x=100:y=460:enable='gte(t,3.0)',
drawbox=x=200:y=550:w=1520:h=120:color=0xFF4444@0.85:t=fill:enable='gte(t,4.5)',
drawtext=textfile=$WORK/texts/t11.txt:fontfile=$FONT:fontsize=64:fontcolor=white:x=(w-text_w)/2:y=580:enable='gte(t,4.5)',
drawbox=x=0:y=0:w=1920:h=1080:color=0xF2F1ED:t=fill:enable='gte(t,11.5)',
drawtext=textfile=$WORK/texts/t12.txt:fontfile=$FONT:fontsize=180:fontcolor=0x151515:x=(w-text_w)/2:y=(h-text_h)/2-40:enable='gte(t,11.5)',
drawtext=textfile=$WORK/texts/t13.txt:fontfile=$FONT:fontsize=48:fontcolor=0x151515:x=(w-text_w)/2:y=740:enable='gte(t,13.0)'
"

echo "Encoding Clip 03: Stakes & Grok Beat (0:41.24-0:57.14)..."
encode "$WORK/03.mp4" -loop 1 -i "$CHARACTER" -t 15.9 -vf "
crop=1600:900:0:230,scale=1920:1080,
drawbox=x=0:y=0:w=1000:h=1080:color=0xE6E0D2@0.94:t=fill,
drawtext=textfile=$WORK/texts/t14.txt:fontfile=$FONT:fontsize=64:fontcolor=0x151515:x=80:y=100,
drawtext=textfile=$WORK/texts/t15.txt:fontfile=$FONT:fontsize=64:fontcolor=0x151515:x=80:y=180,
drawtext=textfile=$WORK/texts/t16.txt:fontfile=$FONT:fontsize=32:fontcolor=0x5C50D6:x=80:y=300:enable='gte(t,3.0)',
drawtext=textfile=$WORK/texts/t17.txt:fontfile=$FONT:fontsize=36:fontcolor=0x151515:x=80:y=360:enable='gte(t,5.5)',
drawbox=x=80:y=500:w=840:h=180:color=0x151515@0.9:t=fill:enable='gte(t,8.5)',
drawtext=textfile=$WORK/texts/t18.txt:fontfile=$FONT:fontsize=38:fontcolor=0xFFC9B9:x=110:y=535:enable='gte(t,8.5)',
drawtext=textfile=$WORK/texts/t19.txt:fontfile=$FONT:fontsize=38:fontcolor=white:x=110:y=600:enable='gte(t,8.5)'
"

echo "Encoding Clip 04: Frame 003 Live Collision Avoidance (0:57.14-1:20.00)..."
encode "$WORK/04.mp4" -loop 1 -i "$FRAME003" -t 22.86 -vf "
scale=1920:1080,
drawbox=x=0:y=0:w=1920:h=120:color=0x151515@0.92:t=fill,
drawtext=textfile=$WORK/texts/t20.txt:fontfile=$FONT:fontsize=42:fontcolor=0xC9BFFF:x=80:y=40,
drawbox=x=550:y=280:w=780:h=180:color=0x6C5CE7@0.92:t=fill:enable='gte(t,4.0)',
drawtext=textfile=$WORK/texts/t21.txt:fontfile=$FONT:fontsize=28:fontcolor=white:x=570:y=320:enable='gte(t,4.0)',
drawtext=textfile=$WORK/texts/t22.txt:fontfile=$FONT:fontsize=26:fontcolor=0xE0E0FF:x=570:y=380:enable='gte(t,4.0)',
drawbox=x=1360:y=280:w=520:h=180:color=0x151515@0.92:t=fill:enable='gte(t,9.0)',
drawtext=textfile=$WORK/texts/t23.txt:fontfile=$FONT:fontsize=28:fontcolor=0x91E6AD:x=1380:y=320:enable='gte(t,9.0)',
drawtext=textfile=$WORK/texts/t24.txt:fontfile=$FONT:fontsize=26:fontcolor=white:x=1380:y=365:enable='gte(t,9.0)'
"

echo "Encoding Clip 05: Frame 005 3-Chat Cold Start (1:20.00-1:45.00)..."
encode "$WORK/05.mp4" -loop 1 -i "$FRAME005" -t 25.0 -vf "
scale=1920:1080,
drawbox=x=0:y=0:w=1920:h=120:color=0x151515@0.92:t=fill,
drawtext=textfile=$WORK/texts/t25.txt:fontfile=$FONT:fontsize=42:fontcolor=white:x=80:y=40,
drawbox=x=80:y=920:w=1760:h=110:color=0x6C5CE7@0.92:t=fill:enable='gte(t,3.0)',
drawtext=textfile=$WORK/texts/t26.txt:fontfile=$FONT:fontsize=32:fontcolor=white:x=110:y=940:enable='gte(t,3.0)',
drawtext=textfile=$WORK/texts/t27.txt:fontfile=$FONT:fontsize=24:fontcolor=0xE0E0FF:x=110:y=985:enable='gte(t,3.0)'
"

echo "Encoding Clip 06: Product & Safety (1:45.00-2:05.00)..."
encode "$WORK/06.mp4" -loop 1 -i "$LOGO" -t 20.0 -vf "
crop=1500:1125:50:265,scale=960:720,
pad=1920:1080:0:180:color=0xF2F1ED,
drawtext=textfile=$WORK/texts/t28.txt:fontfile=$FONT:fontsize=48:fontcolor=0x151515:x=950:y=105,
drawbox=x=1000:y=230:w=720:h=100:color=white:t=fill,
drawbox=x=1000:y=360:w=720:h=100:color=white:t=fill,
drawbox=x=1000:y=490:w=720:h=100:color=white:t=fill,
drawtext=textfile=$WORK/texts/t29.txt:fontfile=$FONT:fontsize=36:fontcolor=0x151515:x=1040:y=260,
drawtext=textfile=$WORK/texts/t30.txt:fontfile=$FONT:fontsize=36:fontcolor=0x151515:x=1040:y=390,
drawtext=textfile=$WORK/texts/t31.txt:fontfile=$FONT:fontsize=34:fontcolor=0x151515:x=1040:y=520,
drawbox=x=950:y=680:w=820:h=100:color=0x6C5CE7:t=fill:enable='gte(t,5.0)',
drawtext=textfile=$WORK/texts/t32.txt:fontfile=$FONT:fontsize=28:fontcolor=white:x=970:y=715:enable='gte(t,5.0)'
"

echo "Encoding Clip 07: Outro & Call to Action (2:05.00-2:26.58)..."
encode "$WORK/07.mp4" -loop 1 -i "$LOGO" -t 21.58 -vf "
crop=1500:1125:50:265,scale=1000:750,
pad=1920:1080:55:165:color=0xF2F1ED,
drawtext=textfile=$WORK/texts/t33.txt:fontfile=$FONT:fontsize=72:fontcolor=0x151515:x=1120:y=280,
drawtext=textfile=$WORK/texts/t34.txt:fontfile=$FONT:fontsize=32:fontcolor=0x333333:x=1120:y=390,
drawtext=textfile=$WORK/texts/t35.txt:fontfile=$FONT:fontsize=32:fontcolor=0x5C50D6:x=1120:y=480,
drawtext=textfile=$WORK/texts/t36.txt:fontfile=$FONT:fontsize=27:fontcolor=0x555555:x=1120:y=550
"

CONCAT="$WORK/concat.txt"
: > "$CONCAT"
for clip in "$WORK"/01.mp4 "$WORK"/02.mp4 "$WORK"/03.mp4 "$WORK"/04.mp4 "$WORK"/05.mp4 "$WORK"/06.mp4 "$WORK"/07.mp4; do
  printf "file '%s'\n" "$clip" >> "$CONCAT"
done

echo "Multiplexing video clips with real audio track rough_cut_v3.wav..."
"$FF" -y -loglevel error -f concat -safe 0 -i "$CONCAT" -i "$AUDIO" \
  -map 0:v -map 1:a -c:v libx264 -preset medium -crf 17 -pix_fmt yuv420p \
  -c:a aac -b:a 256k -r 30 -shortest -movflags +faststart "$OUT"

echo "Done! Rendered fresh cut to: $OUT"
"$FF" -hide_banner -i "$OUT" 2>&1 | grep -E 'Duration|Stream #'
