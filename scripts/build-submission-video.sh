#!/bin/sh
# Build the Get Smarter submission cut from the real narration, cold-start
# screenshots, and repository-backed demo evidence. The source WAV is never
# normalized or rewritten. Output defaults to /private/tmp for safe review.
set -eu

ROOT=$(CDPATH= cd -- "$(dirname "$0")/.." && pwd)
MEDIA=${GET_SMARTER_MEDIA:-/Users/maryann/getsmarter_video}
FF=${GET_SMARTER_FFMPEG:-$MEDIA/.venv/lib/python3.14/site-packages/imageio_ffmpeg/binaries/ffmpeg-macos-x86_64-v7.1}
OUT=${GET_SMARTER_VIDEO_OUT:-$ROOT/build_output/getsmarter_codex_v2.mp4}
WORK=${GET_SMARTER_VIDEO_WORK:-$ROOT/build_output/getsmarter-video-v2}

FONT=${GET_SMARTER_FONT:-/System/Library/Fonts/Supplemental/Arial.ttf}
FONT_BOLD=${GET_SMARTER_FONT_BOLD:-/System/Library/Fonts/Supplemental/Arial\ Bold.ttf}
MONO=${GET_SMARTER_MONO:-/System/Library/Fonts/SFNSMono.ttf}
AUDIO="$MEDIA/audio/Get Smarter.wav"
SRT="$MEDIA/transcripts/Get Smarter.srt"
SHOT1="$MEDIA/assets/screenshots/coldstart-01-explore.png"
SHOT2="$MEDIA/assets/screenshots/coldstart-02-reply.png"
CHARACTER="$MEDIA/assets/get-smarter-character.png"
LOGO="$MEDIA/assets/get-smarter-logo.png"
CODEX_CAPTURE=${GET_SMARTER_CODEX_CAPTURE:-$MEDIA/assets/screen-recordings/codex-fresh-readonly.mov}

mkdir -p "$WORK"

encode() {
  output=$1
  shift
  "$FF" -y -loglevel error "$@" -an -c:v libx264 -preset medium -crf 17 -pix_fmt yuv420p -r 30 "$output"
}

# 0:00–0:05 — one word, shown at a scale where it is unmistakable.
encode "$WORK/01.mp4" -loop 1 -i "$SHOT1" -t 5.1 -vf "
crop=1390:310:640:60,scale=1920:428,
pad=1920:1080:0:250:color=0x001f27,
drawbox=x=0:y=0:w=1920:h=1080:color=0x001f27@0.18:t=fill,
drawtext=fontfile=$FONT_BOLD:text='ONE WORD':fontsize=42:fontcolor=0xC9BFFF:x=96:y=96,
drawtext=fontfile=$FONT_BOLD:text='hello':fontsize=126:fontcolor=white:x=96:y=760,
drawtext=fontfile=$FONT:text='A completely fresh chat':fontsize=38:fontcolor=0xAFC3C7:x=100:y=910
"

# 0:05–0:20.8 — the actual cold-start evidence. Crop out the unrelated editor
# pane and the MCP footer; reveal the three facts one beat at a time.
encode "$WORK/02.mp4" -loop 1 -i "$SHOT1" -t 15.7 -vf "
crop=1390:890:640:70,scale=1686:1080,
pad=1920:1080:234:0:color=0x001f27,
drawbox=x=0:y=0:w=500:h=1080:color=0xF2F1ED@0.97:t=fill,
drawtext=fontfile=$FONT_BOLD:text='COLD START':fontsize=44:fontcolor=0x151515:x=58:y=90,
drawtext=fontfile=$FONT:text='Fresh chat':fontsize=34:fontcolor=0x4A4A4A:x=60:y=195,
drawtext=fontfile=$FONT_BOLD:text='1 word':fontsize=58:fontcolor=0x151515:x=60:y=270:enable='gte(t,1.5)',
drawtext=fontfile=$FONT_BOLD:text='13 files':fontsize=58:fontcolor=0x151515:x=60:y=395:enable='gte(t,5.0)',
drawtext=fontfile=$FONT:text='understood':fontsize=31:fontcolor=0x6C5CE7:x=62:y=468:enable='gte(t,5.0)',
drawtext=fontfile=$FONT_BOLD:text='0 changed':fontsize=58:fontcolor=0x151515:x=60:y=590:enable='gte(t,9.0)',
drawtext=fontfile=$FONT:text='before approval':fontsize=31:fontcolor=0x6C5CE7:x=62:y=663:enable='gte(t,9.0)',
drawbox=x=58:y=760:w=370:h=4:color=0x6C5CE7:t=fill,
drawtext=fontfile=$FONT:text='It already knew where to look.':fontsize=28:fontcolor=0x333333:x=60:y=800
"

# 0:20.8–0:31.52 — the familiar cold-start burden, with the character finally
# large enough to perform rather than decorate.
encode "$WORK/03.mp4" -loop 1 -i "$CHARACTER" -t 10.72 -vf "
crop=1600:900:0:230,scale=1920:1080,
drawbox=x=0:y=0:w=930:h=1080:color=0xE6E0D2@0.94:t=fill,
drawtext=fontfile=$FONT_BOLD:text='HOW DO I':fontsize=86:fontcolor=0x151515:x=95:y=150,
drawtext=fontfile=$FONT_BOLD:text='EVEN START?':fontsize=86:fontcolor=0x151515:x=95:y=250,
drawtext=fontfile=$FONT:text='What context?':fontsize=42:fontcolor=0x5C50D6:x=100:y=455:enable='gte(t,2.0)',
drawtext=fontfile=$FONT:text='Which rules?':fontsize=42:fontcolor=0x5C50D6:x=100:y=535:enable='gte(t,4.0)',
drawtext=fontfile=$FONT:text='What can it touch?':fontsize=42:fontcolor=0x5C50D6:x=100:y=615:enable='gte(t,6.0)'
"

# 0:31.52–0:41.24 — context drain, then a hard visual stop on Mary's punchline.
encode "$WORK/04.mp4" -f lavfi -i "color=c=0x111118:s=1920x1080:r=30" -t 9.72 -vf "
drawtext=fontfile=$MONO:text='CONTEXT REMAINING':fontsize=34:fontcolor=0xAAAABD:x=100:y=110,
drawbox=x=100:y=185:w=1500:h=70:color=0x292936:t=fill,
drawbox=x=100:y=185:w='max(90,1500-t*210)':h=70:color=0x8275FF:t=fill,
drawtext=fontfile=$MONO:text='agent output streaming...':fontsize=36:fontcolor=0x888899:x=100:y=350,
drawtext=fontfile=$MONO:text='changing files...':fontsize=36:fontcolor=0xA0A0B0:x=100:y=420:enable='gte(t,1)',
drawtext=fontfile=$MONO:text='installing dependencies...':fontsize=36:fontcolor=0xB0B0C0:x=100:y=490:enable='gte(t,2)',
drawtext=fontfile=$FONT_BOLD:text='WHAT ARE YOU DOING?':fontsize=82:fontcolor=white:x=(w-text_w)/2:y=690:enable='between(t,2.8,6.3)',
drawbox=x=0:y=0:w=1920:h=1080:color=0xC9BFFF:t=fill:enable='gte(t,6.3)',
drawtext=fontfile=$FONT_BOLD:text='STOP.':fontsize=190:fontcolor=0x151515:x=(w-text_w)/2:y=(h-text_h)/2-40:enable='gte(t,6.3)',
drawtext=fontfile=$FONT:text='Just... just stop.':fontsize=48:fontcolor=0x151515:x=(w-text_w)/2:y=740:enable='gte(t,7.4)'
"

# 0:41.24–0:53.56 — personal stakes become a simple progress story.
encode "$WORK/05.mp4" -f lavfi -i "color=c=0xF2F1ED:s=1920x1080:r=30" -t 12.32 -vf "
drawtext=fontfile=$FONT_BOLD:text='2 MONTHS':fontsize=150:fontcolor=0x151515:x=110:y=100,
drawtext=fontfile=$FONT:text='building one real SaaS':fontsize=48:fontcolor=0x4A4A4A:x=120:y=285,
drawbox=x=120:y=500:w=1510:h=16:color=0xD7D3CC:t=fill,
drawbox=x=120:y=500:w='min(1510,1220+t*25)':h=16:color=0x8275FF:t=fill,
drawtext=fontfile=$FONT_BOLD:text='BETA':fontsize=72:fontcolor=0x151515:x=1535:y=420,
drawtext=fontfile=$FONT:text='inches away':fontsize=42:fontcolor=0x6C5CE7:x=1350:y=560,
drawtext=fontfile=$FONT_BOLD:text='OPENAI BUILD WEEK':fontsize=82:fontcolor=0x151515:x=115:y=760:enable='gte(t,7.2)',
drawtext=fontfile=$FONT:text='Maybe this is the unlock.':fontsize=40:fontcolor=0x4A4A4A:x=120:y=870:enable='gte(t,8.5)'
"

# 0:53.56–1:10.9 — Codex enters, but inside a very visible boundary.
encode "$WORK/06.mp4" -f lavfi -i "color=c=0x17171D:s=1920x1080:r=30" -t 17.34 -vf "
drawtext=fontfile=$FONT_BOLD:text='CODEX':fontsize=138:fontcolor=white:x=140:y=120,
drawtext=fontfile=$FONT:text='New capability. New relationship.':fontsize=42:fontcolor=0xB9B9C8:x=150:y=285,
drawbox=x=1040:y=110:w=680:h=720:color=0xC9BFFF@0.10:t=fill,
drawbox=x=1040:y=110:w=680:h=720:color=0xC9BFFF:t=8,
drawtext=fontfile=$FONT_BOLD:text='SANDBOX':fontsize=76:fontcolor=0xC9BFFF:x=1145:y=370,
drawtext=fontfile=$FONT:text='stay where I can see you':fontsize=35:fontcolor=white:x=1110:y=485,
drawtext=fontfile=$FONT_BOLD:text='I DO NOT TRUST YOU YET.':fontsize=56:fontcolor=white:x=140:y=680:enable='gte(t,9.8)',
drawtext=fontfile=$FONT:text='Fair.':fontsize=40:fontcolor=0x8275FF:x=145:y=780:enable='gte(t,11.6)'
"

# 1:10.9–1:20.08 — real fresh-session evidence. Use two pristine frames from
# the variable-frame-rate screen recording: Mary's prompt, then Codex's explicit
# read-only response. This avoids turning 20 seconds of honest waiting into
# unreadable motion while preserving the exact on-screen evidence.
"$FF" -y -loglevel error -ss 5 -i "$CODEX_CAPTURE" -frames:v 1 \
  -vf "crop=1856:1044:1850:0,scale=1920:1080" "$WORK/codex-prompt.png"
"$FF" -y -loglevel error -ss 20 -i "$CODEX_CAPTURE" -frames:v 1 \
  -vf "crop=1856:1044:1850:0,scale=1920:1080" "$WORK/codex-readonly.png"
encode "$WORK/07.mp4" \
  -loop 1 -t 3 -i "$WORK/codex-prompt.png" \
  -loop 1 -t 6.18 -i "$WORK/codex-readonly.png" \
  -filter_complex "
[0:v]trim=duration=3,setpts=PTS-STARTPTS[prompt];
[1:v]trim=duration=6.18,setpts=PTS-STARTPTS[readonly];
[prompt][readonly]concat=n=2:v=1:a=0,
drawbox=x=55:y=65:w=555:h=74:color=0xF2F1ED@0.94:t=fill,
drawtext=fontfile=$FONT_BOLD:text='FRESH CODEX SESSION':fontsize=32:fontcolor=0x151515:x=82:y=86[v]
" -map "[v]" -t 9.18

# 1:20.08–1:37.6 — the product problem and solution in one diagram.
encode "$WORK/08.mp4" -f lavfi -i "color=c=0x17171D:s=1920x1080:r=30" -t 17.52 -vf "
drawtext=fontfile=$FONT_BOLD:text='THE HANDOFF PROBLEM':fontsize=70:fontcolor=white:x=(w-text_w)/2:y=70,
drawbox=x=110:y=320:w=390:h=230:color=0x2B2B35:t=fill,
drawbox=x=765:y=320:w=390:h=230:color=0x2B2B35:t=fill,
drawbox=x=1420:y=320:w=390:h=230:color=0x2B2B35:t=fill,
drawtext=fontfile=$FONT_BOLD:text='CLAUDE':fontsize=54:fontcolor=white:x=195:y=390,
drawtext=fontfile=$FONT_BOLD:text='YOU':fontsize=54:fontcolor=0xC9BFFF:x=895:y=390,
drawtext=fontfile=$FONT_BOLD:text='NEW AGENT':fontsize=49:fontcolor=white:x=1465:y=390,
drawtext=fontfile=$MONO:text='COPY':fontsize=31:fontcolor=0xFFB4B4:x=570:y=360:enable='lt(t,9.0)',
drawtext=fontfile=$MONO:text='PASTE':fontsize=31:fontcolor=0xFFB4B4:x=1220:y=470:enable='lt(t,9.0)',
drawbox=x=500:y=433:w=265:h=5:color=0xFF7777:t=fill:enable='lt(t,9.0)',
drawbox=x=1155:y=433:w=265:h=5:color=0xFF7777:t=fill:enable='lt(t,9.0)',
drawbox=x=515:y=700:w=890:h=190:color=0xC9BFFF:t=fill:enable='gte(t,9.0)',
drawtext=fontfile=$FONT_BOLD:text='GET SMARTER':fontsize=64:fontcolor=0x151515:x=(w-text_w)/2:y=735:enable='gte(t,9.0)',
drawtext=fontfile=$FONT:text='shared context + boundaries + messages':fontsize=31:fontcolor=0x333333:x=(w-text_w)/2:y=820:enable='gte(t,9.0)'
"

# 1:37.6–1:48.64 — the human role change is the emotional payoff.
encode "$WORK/09.mp4" -f lavfi -i "color=c=0xC9BFFF:s=1920x1080:r=30" -t 11.04 -vf "
drawtext=fontfile=$FONT:text='COPY-PASTE TASK RABBIT':fontsize=54:fontcolor=0x4F486F:x=(w-text_w)/2:y=205,
drawbox=x=430:y=250:w=1060:h=9:color=0x151515:t=fill:enable='gte(t,2.0)',
drawtext=fontfile=$FONT_BOLD:text='PROJECT':fontsize=150:fontcolor=0x151515:x=(w-text_w)/2:y=430:enable='gte(t,3.1)',
drawtext=fontfile=$FONT_BOLD:text='MANAGER':fontsize=150:fontcolor=0x151515:x=(w-text_w)/2:y=590:enable='gte(t,3.6)',
drawtext=fontfile=$FONT:text='The human stays in charge.':fontsize=38:fontcolor=0x403B58:x=(w-text_w)/2:y=835:enable='gte(t,5.0)'
"

# 1:48.64–2:08.4 — explain the small, concrete mechanism and finish on a real
# repository-backed lifecycle rather than another abstract title card.
encode "$WORK/10.mp4" -loop 1 -i "$LOGO" -t 19.76 -vf "
crop=1500:1125:50:265,scale=960:720,
pad=1920:1080:0:180:color=0xF2F1ED,
drawtext=fontfile=$FONT_BOLD:text='FILES ALREADY INSIDE YOUR PROJECT':fontsize=52:fontcolor=0x151515:x=950:y=105,
drawbox=x=1020:y=245:w=690:h=115:color=white:t=fill,
drawbox=x=1020:y=395:w=690:h=115:color=white:t=fill,
drawbox=x=1020:y=545:w=690:h=115:color=white:t=fill,
drawtext=fontfile=$MONO:text='AGENTS.md':fontsize=38:fontcolor=0x151515:x=1070:y=280,
drawtext=fontfile=$MONO:text='CURRENT_TASK.md':fontsize=38:fontcolor=0x151515:x=1070:y=430,
drawtext=fontfile=$MONO:text='okf/coordination/':fontsize=36:fontcolor=0x151515:x=1070:y=580,
drawtext=fontfile=$FONT_BOLD:text='RULES':fontsize=38:fontcolor=0x6C5CE7:x=1025:y=750:enable='gte(t,8.0)',
drawtext=fontfile=$FONT_BOLD:text='CURRENT WORK':fontsize=38:fontcolor=0x6C5CE7:x=1245:y=750:enable='gte(t,10.0)',
drawtext=fontfile=$FONT_BOLD:text='MESSAGES':fontsize=38:fontcolor=0x6C5CE7:x=1570:y=750:enable='gte(t,12.0)',
drawtext=fontfile=$FONT:text='before the first code change':fontsize=36:fontcolor=0x333333:x=1110:y=850:enable='between(t,13.0,14.0)',
drawbox=x=0:y=0:w=1920:h=1080:color=0x17171D:t=fill:enable='gte(t,14.0)',
drawtext=fontfile=$MONO:text='GET SMARTER — COLD INTRODUCTION DEMO':fontsize=38:fontcolor=0xC9BFFF:x=130:y=110:enable='gte(t,14.0)',
drawtext=fontfile=$MONO:text='1 open item for Codex':fontsize=42:fontcolor=white:x=130:y=245:enable='between(t,14.0,16.0)',
drawtext=fontfile=$MONO:text='Resolved — Accepted bounded plan':fontsize=38:fontcolor=0x91E6AD:x=130:y=390:enable='gte(t,15.0)',
drawtext=fontfile=$MONO:text='Next introduction':fontsize=31:fontcolor=0xAAAABD:x=130:y=520:enable='gte(t,16.0)',
drawtext=fontfile=$MONO:text='0 open items for Codex':fontsize=42:fontcolor=white:x=130:y=600:enable='gte(t,16.0)',
drawtext=fontfile=$MONO:text='Get Smarter doctor — OK':fontsize=38:fontcolor=0x91E6AD:x=130:y=735:enable='gte(t,17.0)'
"

# 2:08.4–2:14.84 — six quiet seconds for the name, promise, and public URL.
encode "$WORK/11.mp4" -loop 1 -i "$LOGO" -t 6.44 -vf "
crop=1500:1125:50:265,scale=1000:750,
pad=1920:1080:55:165:color=0xF2F1ED,
drawtext=fontfile=$FONT_BOLD:text='BEFORE IT TOUCHES THE CODE.':fontsize=45:fontcolor=0x151515:x=1120:y=380,
drawtext=fontfile=$FONT:text='github.com/TheLazyAI/get-smarter':fontsize=32:fontcolor=0x5C50D6:x=1125:y=470,
drawtext=fontfile=$FONT:text='OpenAI Build Week 2026':fontsize=27:fontcolor=0x555555:x=1125:y=530
"

CONCAT="$WORK/concat.txt"
: > "$CONCAT"
for clip in "$WORK"/01.mp4 "$WORK"/02.mp4 "$WORK"/03.mp4 "$WORK"/04.mp4 \
  "$WORK"/05.mp4 "$WORK"/06.mp4 "$WORK"/07.mp4 "$WORK"/08.mp4 \
  "$WORK"/09.mp4 "$WORK"/10.mp4 "$WORK"/11.mp4; do
  printf "file '%s'\n" "$clip" >> "$CONCAT"
done

# Burn accessibility subtitles last, across the complete timeline. A shaded
# lower-third keeps them readable without turning every screen into a caption card.
"$FF" -y -loglevel error -f concat -safe 0 -i "$CONCAT" -i "$AUDIO" \
  -vf "subtitles='$SRT':fontsdir='/Users/maryann/Library/Fonts':force_style='FontName=Poppins,FontSize=16,PrimaryColour=&H00151515,OutlineColour=&H00EDF1F2,BackColour=&H00EDF1F2,BorderStyle=3,Outline=1,Shadow=0,MarginV=28,Alignment=2'" \
  -map 0:v -map 1:a -c:v libx264 -preset medium -crf 17 -pix_fmt yuv420p \
  -c:a aac -b:a 256k -r 30 -shortest -movflags +faststart "$OUT"

echo "$OUT"
"$FF" -hide_banner -i "$OUT" 2>&1 | grep -E 'Duration|Stream #'
