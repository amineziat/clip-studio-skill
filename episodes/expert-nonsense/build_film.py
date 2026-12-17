"""build_film.py: writes film.json for THE EXPERT WHO SAID NOTHING (rough board, 2026-12-17).
One table for the whole film: places, props, takes (camera stations on word anchors), acts, sentences, fx, moods, sound.
Run:  python3 build_film.py && python3 ../../tools/film_plan.py check film.json
Frames from voice/words.json (30 fps). Places sit in their own x range (hall 0, office 100, tape room 200, classroom 300, studio 400, living room 500),
so a character never shows up in the wrong room."""
import json, os
HERE = os.path.dirname(os.path.abspath(__file__))
W = json.load(open(os.path.join(HERE, "voice/words.json")))
def F(i): return int(round(W[i]["s"] * 30))          # frame of word i
def E(i): return int(round(W[i]["e"] * 30))
END = E(len(W) - 1) + 21                              # last word + 0.7 s hold

# ---------------------------------------------------------------- cast
TH = {"thin": 3.1, "standard": 2.95, "fat": 2.8}
CAST = {}
def cast(who, size, h, puppet=None): CAST[who] = {"puppet": "cast:nonsense/" + (puppet or who), "height": h, "heads_tall": TH[size], "walk_speed": 1.0}
cast("actor", "standard", 1.76); cast("researcher", "thin", 1.74); cast("complainer", "fat", 1.8); cast("principal", "standard", 1.66)
cast("yes_expert", "thin", 1.7); cast("chef", "fat", 1.82); cast("viewer", "standard", 1.74)
for i, (sz, h) in enumerate([("fat", 1.78), ("thin", 1.72), ("standard", 1.75), ("standard", 1.77), ("fat", 1.74), ("thin", 1.76), ("standard", 1.8), ("standard", 1.66), ("fat", 1.79), ("thin", 1.68)], 1): cast("exp%d" % i, sz, h)
for i, (sz, h) in enumerate([("standard", 1.74), ("thin", 1.66), ("fat", 1.7), ("standard", 1.76), ("thin", 1.68), ("fat", 1.78)], 1): cast("teach%d" % i, sz, h)

# ---------------------------------------------------------------- places (set modules in sets/)
CS = {"amount": 0, "rim_amount": 0}
PLACES = {
    "hall": {"set": "hotel", "mode": "hall", "light": "interior", "backdrop": 7, "kit3d": {"pbr": True, "relief": True},
             "light_over": {"fog_col": "#9a8064", "fog_near": 3, "fog_far": 26, "amb": "#d9bf9a", "ai": 1.55, "hor": "#3a2a20", "tint": "#fff2e2", "card_shade": CS}, "state": {"house": 0, "doors": 0, "board": 1, "minutes": 0}, "events": []},
    "corridor": {"set": "hotel", "mode": "corridor", "light": "interior", "backdrop": 5,
                 "light_over": {"fog_col": "#b8c4c8", "fog_near": 1.5, "fog_far": 20, "amb": "#c8dcea", "ai": 1.5, "hor": "#2a3036", "tint": "#f2f8ff", "card_shade": CS}, "state": {"house": 0, "doors": 0, "board": 1, "flicker": 1}, "events": []},
    "office": {"set": "office", "light": "golden", "backdrop": 4,
               "light_over": {"fog_col": "#c8a478", "fog_near": 1.2, "fog_far": 14, "amb": "#e8caa0", "ai": 1.5, "hor": "#5a4030", "tint": "#fff0dc", "card_shade": CS}, "state": {}, "events": []},
    "taperoom": {"set": "taperoom", "light": "night", "backdrop": 5,
                 "light_over": {"fog_col": "#46507a", "fog_near": 1.2, "fog_far": 14, "amb": "#7a8ad0", "ai": 1.6, "hor": "#101830", "tint": "#dfe8ff", "card_shade": CS}, "state": {}, "events": []},
    "classroom": {"set": "classroom", "light": "morning", "backdrop": 6,
                  "light_over": {"fog_col": "#d8d0bc", "fog_near": 1.5, "fog_far": 16, "amb": "#dce6f0", "ai": 1.6, "hor": "#a8c0d8", "tint": "#fffaf0", "card_shade": CS}, "state": {}, "events": []},
    "studio": {"set": "studio", "light": "interior", "backdrop": 6,
               "light_over": {"fog_col": "#3a3044", "fog_near": 1.2, "fog_far": 15, "amb": "#e8dcf0", "ai": 1.1, "hor": "#18141c", "tint": "#ffffff", "card_shade": CS}, "state": {}, "events": []},
    "living": {"set": "living", "light": "night", "backdrop": 4,
               "light_over": {"fog_col": "#5a3e34", "fog_near": 2, "fog_far": 20, "amb": "#8a8ac8", "ai": 1.5, "hor": "#101830", "tint": "#ffe8d8", "card_shade": CS}, "state": {}, "events": []},
}
def ev(place, f0, f1, obj, a, b):
    PLACES[place]["events"].append({"f0": f0, "f1": f1, "obj": obj, "from": a, "to": b})

# ---------------------------------------------------------------- props (named things the camera shows)
PROPS = {
    "board": {"pos": [1.75, 12.65, 2.2], "h": 1.45, "kind": "the chalkboard of nonsense"},
    "podium": {"pos": [-1.15, 11.25, 1.0], "h": 1.1, "kind": "the podium, DR. FOX card"},
    "rows": {"pos": [0, 5.5, .9], "h": 1.0, "kind": "the rows of experts"},
    "hall_clock": {"pos": [0, .05, 3.25], "h": .7, "kind": "the hall clock over the doors"},
    "doors": {"pos": [0, 0, 1.2], "h": 2.3, "kind": "the double doors"},
    "door_sign": {"pos": [1.45, -.14, 1.65], "h": .42, "kind": "ROOM 1 LECTURE 8 PM"},
    "envelope": {"pos": [3.75, 12.35, 1.45], "h": .2, "kind": "the cash envelope"},
    "magazine": {"pos": [99.75, 2.45, .78], "h": .3, "kind": "GAME MATH, one thin magazine"},
    "office_board": {"pos": [102.95, 2.4, 1.55], "h": 1.05, "kind": "the coaching board"},
    "plate": {"pos": [100.25, 2.2, .8], "h": .1, "kind": "the DR. FOX name plate"},
    "resume": {"pos": [100.55, 2.25, .5], "h": .8, "kind": "the long resume"},
    "office_clock": {"pos": [100.9, 5.12, 2.25], "h": .4, "kind": "the office clock"},
    "tape_tv": {"pos": [199.93, 5.03, 1.24], "h": .6, "kind": "the TV playing the tape"},
    "recorder": {"pos": [201.15, 5.15, 1.1], "h": .4, "kind": "the reel-to-reel"},
    "class_tv": {"pos": [301.33, 6.13, 1.24], "h": .6, "kind": "the TV in the classroom"},
    "roast": {"pos": [400.45, 4.75, 1.1], "h": .3, "kind": "the golden roast"},
    "onair": {"pos": [402.2, 5.17, 2.9], "h": .24, "kind": "ON AIR"},
    "living_tv": {"pos": [500.42, 3.6, 1.3], "h": .6, "kind": "the TV with the roast"},
    "fork": {"pos": [500.2, 3.25, 1.25], "h": .2, "kind": "the empty fork"},
    "form": {"pos": [1.55, 7.2, .78], "h": .3, "kind": "the survey form"},
}

# ---------------------------------------------------------------- acts
ACTS = []
def act(who, at, **k):
    a = {"who": who, "at": at}; a.update(k); ACTS.append(a)
def tp(who, at, pos, **k):                           # teleport (a cut to another place): lands in 1 frame
    act(who, at, pos=pos, move_s=0.04, linear=True, **k)

HALL_ROW = [7.5, 6.5, 5.5, 4.5, 3.5]
SEAT = {  # who: (x, row y) in the hall; every chair faces +Y (the stage)
    "exp3": (-1.4, 7.5), "exp1": (-2.2, 7.5), "exp5": (-3.0, 7.5), "yes_expert": (1.4, 7.5), "exp9": (4.6, 7.5), "exp8": (3.0, 7.5),   # exp9 on the end seat: his medium ("think") has no neighbour on the frame edge
    "exp2": (-1.4, 6.5), "exp4": (-2.2, 6.5), "exp7": (-3.8, 6.5), "exp10": (3.0, 6.5),
    "teach1": (-1.4, 5.5), "teach4": (-2.2, 5.5), "teach6": (1.4, 5.5), "teach5": (2.2, 5.5)}
TAPE = {"complainer": (200.7, 3.7), "exp2": (198.3, 3.7), "exp6": (199.9, 3.7), "exp8": (199.1, 3.7), "exp10": (198.3, 2.6)}
CLASS = {"teach1": (297.6, 4.9), "teach2": (298.9, 4.9), "teach3": (301.1, 4.9), "teach4": (297.6, 3.7), "teach5": (298.9, 3.7), "teach6": (301.1, 3.7), "exp7": (302.4, 3.7)}   # exp1 stays in the hall: on the near desk he was always half out of the classroom wide
PARK = [900, 900, 0]                                  # off every set (a character not in the scene)

# shot boundaries (frames): where each take starts
T_OFFICE, T_CORR, T_HALL2, T_TAPE, T_CLASS, T_BRAIN, T_STUDIO, T_LIVING, T_HALL3 = 118, 565, 772, 1180, 1330, 1462, 1598, 1678, 1762

# ---- acting: every beat is an episode move (moves/nx.mjs) drawn new each frame, STUDIO MOTION timing. mv() leaves the length open:
# the post-pass below sets it to the frames until that character's next pose, so every move lands and settles before the next one.
def mv(who, at, move, **k): act(who, at, pose=("NX", move), **k)
def lib(who, at, pose, **k): act(who, at, pose=pose, **k)         # a library motion move (shrug, react) where nx has none
# ---- seats: SEATS[who] = [(f0, (x, y) or None)]. A seated person's card sits on the near side of the seat; the view (front / 3/4 / side / back)
# and that position follow the camera round the chair every frame (second pass), so nobody faces into the chair back or sinks through the seat.
SEATS = {}
LIVING_COUCH = (499.4, 1.4)                                   # sets/living.js LIVING.couch (the sofa faces +Y, the TV)
SEAT_Z = {}                                                    # seat height above SEAT_H .44 (the sofa cushion top is .53)
def sit(who, f, xy, **k):
    SEATS.setdefault(who, []).append((f, xy))
    if xy is None: tp(who, f, PARK, upright=False, **k); return
    tp(who, f, [xy[0], xy[1] + .05, 0], upright=True, **k)

# --- who sits where, when
for who in ("teach2", "teach3", "exp6", "complainer"): sit(who, 0, None, view="front", face="standard")
for i, who in enumerate(SEAT):
    sit(who, 0, SEAT[who], view="front", face="k:concentrate" if who.startswith("exp") else "standard"); mv(who, 0, "listen")
for who, xy in TAPE.items(): sit(who, T_TAPE, xy, view="back")
for who in TAPE:
    if who in SEAT and who not in CLASS: sit(who, T_CLASS, SEAT[who])
    elif who not in CLASS: sit(who, T_CLASS, None)
for who, xy in CLASS.items(): sit(who, T_CLASS, xy, view="front")
for who in CLASS: sit(who, T_BRAIN, SEAT.get(who))
# (exp9 sits on the end seat all film, so the YES expert sits alone in his medium at the end)

# --- room one listens to the lecture: small varied acting, never all at once
LISTEN = ["exp1", "exp3", "exp5", "exp9", "exp8", "yes_expert", "exp2", "exp6", "exp7", "exp10", "teach1", "teach4", "teach6", "teach5"]
for i, who in enumerate(LISTEN):
    if who not in SEAT: continue
    mv(who, 64 + i * 5, ["think", "lean", "nod", "listen", "write"][i % 5], face=["k:think", "k:wow", "k:concentrate", "k:concentrate", "k:concentrate"][i % 5])

# ---- THE ACTOR
act("actor", 0, pos=[.35, 11.65, .45], view="front", dir=1, face="k:excited", note="FRAME 0: arms wide in the spot, the board of nonsense behind him"); mv("actor", 0, "conduct")
act("actor", 22, face="k:slyWink", note="the wink to the Researcher on 'paid'")
mv("actor", 40, "chalk", view="side", dir=1, face="k:excited", upright=True, note="lectures at the board (upright: a card leaning back to a high lens pushed his head into the slate)")
mv("actor", 92, "glasses", view="34", dir=1, face="k:proud", upright=False)
# office
tp("actor", T_OFFICE, [99.35, 1.85, 0], view="side", dir=1, face="k:skeptical"); mv("actor", T_OFFICE, "still")
mv("actor", 150, "magazine", face="k:wow", note="holds the magazine up to the light: thin as a leaf")
act("actor", 182, face="k:skeptical")
lib("actor", 213, "m:shrug/A", face="k:sour")
tp("actor", 236, [101.95, 3.05, 0], view="side", dir=1, face="k:concentrate"); mv("actor", 236, "still")
mv("actor", 262, "circle", view="34", dir=1, face="k:concentrate", note="traces the circle in the air")
lib("actor", 300, "m:react/idea", view="34", face="k:happy", note="reads the invented word, delighted")
mv("actor", 322, "point", view="34", dir=-1, face="k:proud", note="points LEFT with conviction")
mv("actor", 333, "point", view="34", dir=1, face="k:proud", note="then RIGHT")
mv("actor", 344, "heart", view="front", face="k:confused", note="both at once")
tp("actor", 360, [99.05, 1.9, 0], view="side", dir=1, face="k:wow"); mv("actor", 360, "still")
act("actor", 385, face="k:happy")
mv("actor", 420, "glasses", view="34", dir=1, face="k:proud", note="puffs out his chest at the long resume")
act("actor", 466, face="k:think")
mv("actor", 500, "sideburns", view="34", dir=1, face="k:nervous")
# corridor
tp("actor", T_CORR, [.45, -.75, 0], view="34", dir=-1, face="k:worried"); mv("actor", T_CORR, "wring")
act("actor", 589, face="k:scared", note="stares at the Researcher")
mv("actor", 622, "five", face="k:nervous", say=[76, 81], note="They'll catch me in five minutes!")
mv("actor", 660, "wring", face="k:scared")
mv("actor", 709, "stumble", view="side", dir=1, face="k:scared", note="pushed toward the doors")
mv("actor", 718, "walk", view="back", face="k:scared"); act("actor", 718, pos=[.3, 1.6, 0], move_s=1.8, linear=True)
# hall: the lecture
tp("actor", T_HALL2, [3.2, 12.0, .45], view="34", dir=-1, face="k:nervous"); mv("actor", T_HALL2, "sideburns")
lib("actor", 830, "m:walk/B", view="side", dir=-1, face="k:proud", note="struts out on stage, confidence switching on"); act("actor", 830, pos=[.35, 11.65, .45], move_s=1.6, linear=True)
mv("actor", 879, "conduct", view="front", dir=1, face="k:excited", note="waves his hands like a conductor")
mv("actor", 902, "point", face="k:wink", note="points at the front row and winks")
mv("actor", 930, "cheer", face="k:happy")
mv("actor", 975, "point", face="k:browUp", note="picks a question")
mv("actor", 1010, "chalk", view="back", dir=1, face="k:concentrate", upright=True, note="answers on the board: his back to us, facing the slate, 35 cm off it"); act("actor", 1010, pos=[1.3, 12.3, .45], move_s=.4)
mv("actor", 1060, "glasses", view="front", face="k:proud", upright=False); act("actor", 1060, pos=[.85, 12.05, .45], move_s=.35)
mv("actor", 1100, "bow", face="k:happy", note="bows to the applause")
mv("actor", 1140, "cheer", face="k:excited")
# brain (hall) and the return
act("actor", T_BRAIN, pos=[.35, 11.65, .45], move_s=.04, linear=True, view="front", face="k:excited"); mv("actor", T_BRAIN, "conduct")
mv("actor", 1515, "circle", face="k:happy")
mv("actor", 1555, "heart", face="k:excited")
mv("actor", T_HALL3, "conduct", view="front", face="k:happy", note="warm voice, big gestures")
mv("actor", 1795, "point", face="k:wink")
mv("actor", 1830, "cheer", face="k:excited")
lib("actor", 1880, "m:walk/A", view="side", dir=-1, face="k:happy", note="leaves the stage after the talk"); act("actor", 1880, pos=[-4.6, 12.4, .45], move_s=4.6, linear=True)

# ---- THE RESEARCHER
act("researcher", 0, pos=[3.75, 12.6, .45], view="34", dir=-1, face="k:smug", note="in the wings with the cash envelope"); mv("researcher", 0, "sfold")
mv("researcher", 40, "thumbs", view="front", face="k:smirk")
tp("researcher", T_OFFICE, [100.35, 3.4, 0], view="front", face="k:smug"); mv("researcher", T_OFFICE, "still")
mv("researcher", 140, "drop", view="34", dir=-1, face="k:smug", note="drops one magazine on the desk")
lib("researcher", 200, "m:shrug/B", view="front", face="k:smirk", note="that's all")
tp("researcher", 236, [102.6, 2.2, 0], view="back", dir=1, face="k:concentrate", upright=True); mv("researcher", 236, "chalk", note="draws the circle of arrows: back to us, facing the board")
mv("researcher", 288, "chalk", face="k:smug", note="writes FLUMMOXIMATION")
mv("researcher", 318, "sfold", view="34", dir=-1, face="k:smirk", upright=False); act("researcher", 318, pos=[102.45, 2.05, 0], move_s=.3)
tp("researcher", 360, [100.35, 3.4, 0], view="34", dir=-1, face="k:proud"); mv("researcher", 360, "slide", note="slides the name plate across")
mv("researcher", 398, "present", face="k:smug", note="pulls out the resume: ta-da")
mv("researcher", 462, "rule", view="front", face="k:smug", note="the rule")
mv("researcher", 495, "tapclock", view="side", dir=1, face="k:smug", note="taps the clock"); act("researcher", 495, pos=[100.75, 4.55, 0], move_s=.4)
mv("researcher", 522, "chalk", face="k:concentrate", note="chalks the zero"); act("researcher", 522, pos=[102.3, 2.05, 0], move_s=.35)
tp("researcher", T_CORR, [-1.0, -1.45, 0], view="34", dir=1, face="k:smug"); mv("researcher", T_CORR, "sfold")
act("researcher", 632, face="k:skeptical", note="looks at the five fingers")
mv("researcher", 690, "glasses", view="front", face="k:smirk", note="just smiles")
mv("researcher", 703, "push", view="side", dir=1, face="k:smug", note="pushes the actor to the doors")
tp("researcher", T_HALL2, [6.1, 8.3, 0], view="34", dir=-1, face="k:smug"); mv("researcher", T_HALL2, "sfold", note="by the side door")
tp("researcher", T_TAPE, PARK)
tp("researcher", T_HALL3, [5.3, 8.4, 0], view="34", dir=-1, face="k:smug"); mv("researcher", T_HALL3, "sfold")
lib("researcher", 1880, "m:walk/A", view="side", dir=-1, face="k:happy"); act("researcher", 1880, pos=[3.6, 8.25, 0], move_s=1.6, linear=True)
mv("researcher", 1930, "handout", view="front", prop="form", hand="R", face="k:happy", note="hands out the survey forms along row one")
tp("researcher", 1990, [.15, 9.0, 0], view="front", prop=None, face="k:smug", note="LAST FRAME: in the aisle, the board of nonsense behind him, arms folded"); mv("researcher", 1990, "sfold")
act("researcher", 2050, face="k:glanceCam")
act("researcher", 2066, face="k:smug")

# ---- room one reactions
mv("exp4", 776, "doze", face="k:sleepy", note="the dozer, chin down")
mv("exp4", 906, "wake", face="k:shocked", note="wakes with a jerk on the joke")
for i, who in enumerate(["exp1", "exp3", "exp5", "exp9", "yes_expert", "exp8", "teach6"]):
    mv(who, 904 + 2 * i, "laugh" if i % 3 else "chuckle", face="k:laugh")
    mv(who, 950 + 3 * i, "listen", face="k:happy")
for i, who in enumerate(["exp2", "exp7", "exp10", "teach1", "teach4", "teach5", "exp1", "exp9", "exp3"]):
    mv(who, 976 + 2 * i, "handup", face="k:excited", note="hands up for questions")
    mv(who, 1018 + 2 * i, "think" if i % 2 else "nod", face="k:think")
mv("exp3", 1052, "wow", face="k:wow", note="the questioner, deeply impressed")
for i, who in enumerate(SEAT):
    mv(who, 1096 + (i * 3) % 9, "clap_rise", face="k:excited" if i % 2 else "k:happy", note="everyone stands and applauds, then sits")
mv("exp9", 1152, "think", face="k:think", note="it made him think")

# ---- room two (tape room)
mv("complainer", T_TAPE, "fold", face="k:sour")
for i, who in enumerate(["exp2", "exp6", "exp8", "exp10"]): mv(who, T_TAPE, ["lean", "listen", "lean", "listen"][i], face="k:concentrate")
for i, who in enumerate(["exp2", "exp6", "exp8", "exp10"]):
    mv(who, 1230 + 3 * i, ["clap", "nod", "clap", "chuckle"][i], face="k:happy")
mv("complainer", 1272, "jab", face="k:skeptical", say=[166, 169], note="Too much gesturing.")
mv("complainer", 1306, "fold", face="k:sour")
for who in TAPE:
    if who in SEAT and who not in CLASS: mv(who, T_CLASS, "listen", face="k:concentrate")

# ---- room three (classroom)
for i, who in enumerate(CLASS): mv(who, T_CLASS, "write" if i % 3 == 0 else "listen", face="k:concentrate")
tp("principal", 0, PARK, view="front", face="k:happy")
tp("principal", T_CLASS, [300.2, 6.3, 0], view="front", face="k:happy"); mv("principal", T_CLASS, "still")
mv("principal", 1413, "adore", face="k:adore", say=[182, 183], note="extremely articulate")
mv("principal", 1440, "scribble", face="k:happy", note="writes it on her form")
for i, who in enumerate(CLASS):
    mv(who, 1376 + 3 * i, ["nod", "lean", "think", "nod"][i % 4], face="k:happy" if i % 2 else "k:think")
tp("principal", T_BRAIN, PARK)
for who in CLASS:
    if who in SEAT: mv(who, T_BRAIN, "listen", face="k:concentrate")
mv("exp3", T_BRAIN, "lean", face="k:wow", note="open-mouthed attention, the words float past unread")

# ---- analogy: chef + viewer
tp("chef", 0, PARK, view="front", face="k:happy")
tp("chef", T_STUDIO, [400.0, 3.95, 0], view="front", face="k:excited"); mv("chef", T_STUDIO, "present")
mv("chef", 1646, "thumbs", face="k:laugh", note="thumbs up to the studio camera")
tp("chef", T_LIVING, PARK)
tp("viewer", 0, PARK, view="side", dir=1, face="k:happy")
sit("viewer", T_LIVING, (LIVING_COUCH[0] - .5, LIVING_COUCH[1] + .1, 0, "sofa"), face="k:adore", note="on the couch, leaning in to the TV"); mv("viewer", T_LIVING, "tvlean")   # feet on the floor: he sinks 9 cm into the couch cushion
mv("viewer", 1720, "tvfork", prop="fork", hand="R", face="k:sad", note="lifts his fork: empty")
act("viewer", 1752, face="k:teary")
sit("viewer", T_HALL3, None); tp("viewer", T_HALL3, PARK)

# ---- the return to the hall: room one glowing, the notebook, the survey, the YES
for i, who in enumerate(SEAT):
    mv(who, T_HALL3 + (sum(map(ord, who)) % 7), ["listen", "nod", "lean"][i % 3], face="k:happy")
mv("exp1", 1856, "closebook", face="k:proud", note="closes his notebook: a duck doodle, nothing else")
for i, who in enumerate(["exp3", "exp1", "yes_expert", "exp9", "exp8"]):
    mv(who, 1936 + 4 * i, "form", prop="form", hand="R", face="k:concentrate", note="the survey form")
mv("yes_expert", 2002, "tick", prop="form", hand="R", face="k:concentrate", note="ticks YES")
mv("yes_expert", 2030, "thumb", prop=None, face="k:proud", note="nods proudly, thumb up")

# ---- fill in every nx move: its length = frames until that character's next pose; the keys go to moves/nx_keys.mjs
NX_KEYS = set()
def _finish_moves(end):
    by = {}
    for a in ACTS:
        if "pose" in a: by.setdefault(a["who"], []).append(a)
    for who, L in by.items():
        L.sort(key=lambda a: a["at"])
        for i, a in enumerate(L):
            if not (isinstance(a["pose"], tuple) and a["pose"][0] == "NX"): continue
            nxt = next((b["at"] for b in L[i + 1:] if b["at"] > a["at"]), end)
            d = max(12, min(420, nxt - a["at"])); v = (sum(map(ord, who)) * 7 + a["at"]) % 10
            key = "%s.a.%d.%d" % (a["pose"][1], v, d); NX_KEYS.add(key); a["pose"] = "m:nx/%s+props" % key
_finish_moves(END)
open(os.path.join(HERE, "moves", "nx_keys.mjs"), "w").write("// written by build_film.py: every nx move key the film plays\nexport default " + json.dumps(sorted(NX_KEYS)) + ";\n")

# ---------------------------------------------------------------- camera: takes and stations
def st(at, pos, aim, lens, subject, framing, shows, hold=.7, **k):
    s = {"at": at, "pos": pos, "aim": aim, "lens": lens, "subject": subject, "framing": framing, "shows": shows, "hold": hold}; s.update(k); return s
TAKES = [
    {"id": "t1_hook", "place": "hall", "stations": [
        st(0, [-0.9, 7.94, 1.25], [0.54, 12.32, 1.7], 24, "actor", "W", ["actor", "board", "researcher", "envelope"], .9, purpose="FRAME 0: the actor in the spot, arms wide, the board of nonsense, the Researcher in the wings with the envelope"),
        st(["experts"], [-0.2, 3.1, 2.1], [0.45, 10.43, 1.3], 28, "rows", "W", ["rows", "actor"], .25, travel=1.0, creep=.0008, purpose="rise back over the rows of experts"),
        st(["nonsense"], [1.63, 9.47, 2.35], [1.75, 12.65, 2.2], 26, "board", "O", ["board"], 1.0, travel=.7, purpose="CLOSE on the board on 'nonsense'"),
    ]},
    {"id": "t2_office", "place": "office", "stations": [
        st(["actor", 2], [98.55, .8, 1.5], [99.8, 2.5, .95], 24, "magazine", "W", ["magazine", "actor", "researcher"], .5, purpose="the one thin magazine lands on the desk"),
        st(["math"], [97.72, 0.49, 1.25], [100.31, 2.6, 1.2], 24, "actor", "W", ["actor", "researcher", "magazine"], .6, travel=.7),
        st(["coaches"], [100.07, 0.5, 1.2], [102.22, 3.06, 1.45], 24, "researcher", "W", ["researcher", "actor", "office_board"], .6, travel=1.0),
        st(["contradict"], [99.55, 0.85, 1.45], [102.22, 2.49, 1.2], 24, "actor", "W", ["actor", "office_board"], .6, travel=.6),
        st(["name"], [100.55, .7, 1.5], [100.43, 2.42, .9], 26, "plate", "W", ["plate", "resume", "actor"], .5, travel=.7),
        st(["impressive"], [98.08, 0.75, 1.15], [99.7, 2.72, 1.05], 24, "resume", "W", ["resume", "actor", "researcher"], .5, travel=.6),
        st(["hour"], [100.65, 1.5, 1.6], [102.95, 3.05, 1.85], 24, "office_clock", "W", ["office_clock", "office_board", "researcher"], 1.0, travel=.9),
    ]},
    {"id": "t3_corridor", "place": "corridor", "stations": [
        st(["stares"], [2.7, -3.45, 1.45], [-.2, -.75, 1.3], 24, "actor", "W", ["actor", "researcher", "doors", "door_sign"], .6),
        st(["catch"], [2.31, -2.89, 1.25], [-.2, -1.0, 1.4], 24, "actor", "W", ["actor", "researcher"], .7, travel=.6),
        st(["sends"], [-0.2, -3.53, 1.25], [-1.27, -0.24, 1.35], 24, "doors", "W", ["doors", "actor", "researcher"], .3, travel=.6, creep=.0015),
        st(["mind"], [0.3, 1.8, 2.15], [1.8, 8.42, 1.2], 24, "rows", "W", ["rows", "actor"], .5, travel=1.1, lead=8, via=[[.15, -.6, 1.7]], creep=.0015, purpose="through the doors into the hall"),
    ]},
    {"id": "t4_lecture", "place": "hall", "stations": [
        st(["confusing"], [-4.9, 10.2, 1.7], [-0.33, 6.6, 0.95], 21, "exp4", "W", ["rows", "exp4", "exp1"], .5, creep=.0012),
        st(["walks"], [-4.7, 9.92, 1.35], [0.4, 11.65, 1.4], 24, "actor", "W", ["actor", "board"], .4, travel=1.5),
        st(["jokes"], [-3.7, 9.7, 1.4], [-1.54, 5.39, 1.2], 24, "exp4", "W", ["exp4", "exp1", "exp3", "rows", "hall_clock"], .24, travel=1.5),
        st(["60"], [-0.2, 5.27, 2.6], [0.4, 0.09, 3.25], 40, "hall_clock", "O", ["hall_clock"], .5, travel=1.0),
        st(["questions"], [-4.99, 12.56, 2.25], [0.55, 5.67, .95], 24, "rows", "W", ["rows", "actor"], .6, travel=1.0, creep=.0015),
        st(["answer"], [-3.21, 10.43, 2.0], [1.69, 11.95, 1.9], 24, "actor", "W", ["actor", "board"], .4, travel=.8),
        st(["nonsense", 2], [.45, 9.45, 2.0], [1.5, 12.6, 2.1], 24, "board", "O", ["board", "actor"], .6, travel=.6),
    ]},
    {"id": "t4b_applause", "place": "hall", "stations": [
        st(["every", 2], [2.4, 12.5, 2.2], [2.4, 6.0, 1.0], 24, "rows", "W", ["rows"], .6, creep=.0008, purpose="the house lights come up: every expert stands and applauds"),
        st(["think"], [5.35, 9.66, 1.3], [4.95, 7.85, 1.15], 32, "exp9", "M", ["exp9"], .4, travel=.8),
    ]},
    {"id": "t5_tape", "place": "taperoom", "stations": [
        st(T_TAPE, [199.95, 4.2, 1.3], [199.93, 5.4, 1.22], 28, "tape_tv", "O", ["tape_tv"], .1),
        st(["tape"], [202.4, 3.0, 1.55], [199.6, 4.6, 1.0], 24, "tape_tv", "W", ["tape_tv", "recorder", "exp2", "complainer"], .5, travel=.9),
        st(["love"], [202.71, 4.61, 1.45], [199.4, 2.83, 1.0], 18, "exp6", "W", ["exp6", "exp8", "complainer"], .5, travel=1.0, creep=.0012),
        st(["complains"], [202.4, 4.4, 1.45], [200.6, 3.55, 1.1], 28, "complainer", "W", ["complainer"], .6, travel=.6),
    ]},
    {"id": "t6_class", "place": "classroom", "stations": [
        st(T_CLASS, [302.51, 0.45, 1.55], [299.1, 4.73, 1.1], 21, "principal", "W", ["teach1", "principal", "class_tv"], .5),
        st(["teachers"], [303.73, 0.95, 1.45], [299.5, 5.3, 1.05], 18, "teach2", "W", ["teach2", "teach3", "principal"], .5, travel=.8, creep=.0012),
        st(["articulate"], [300.01, 3.94, 1.3], [299.81, 6.23, 1.45], 24, "principal", "M", ["principal"], .6, travel=.7),
    ]},
    {"id": "t7_brain", "place": "hall", "stations": [
        st(T_BRAIN, [0.03, 6.97, 1.35], [-1.4, 7.6, 1.2], 30, "exp3", "M", ["exp3"], .6),
        st(["how"], [0.22, 6.27, 1.6], [-0.6, 11.38, 1.7], 24, "actor", "W", ["exp3", "actor"], .6, travel=1.6),
    ]},
    {"id": "t8_studio", "place": "studio", "stations": [
        st(T_STUDIO, [403.0, .9, 1.75], [400.2, 4.6, 1.2], 24, "chef", "W", ["chef", "roast", "onair"], .5),
        st(["chef"], [400.6, 1.75, 1.55], [400.15, 4.35, 1.3], 24, "chef", "W", ["chef", "roast"], .5, travel=.7),
    ]},
    {"id": "t9_living", "place": "living", "stations": [
        st(T_LIVING, [500.1, 4.25, 1.35], [498.95, 1.5, 0.9], 24, "viewer", "W", ["viewer", "living_tv"], .5),   # from beside the TV: the set's back in the foreground, him on the couch in its glow
        st(["taste"], [500.0, 2.7, 1.2], [498.9, 1.5, 1.0], 27, "viewer", "M", ["viewer", "fork"], .6, travel=.7),
    ]},
    {"id": "t10_end", "place": "hall", "stations": [
        st(T_HALL3, [-3.45, 10.55, 1.95], [0.4, 11.65, 1.65], 24, "actor", "W", ["actor", "board"], .6),
        st(["learning"], [-2.77, 10.5, 1.65], [-2.39, 7.49, 1.0], 21, "exp1", "W", ["exp1", "exp3"], .4, travel=2.0),
        st(["survey"], [2.1, 11.99, 2.3], [3.01, 7.85, 1.1], 21, "researcher", "W", ["researcher", "yes_expert", "exp9"], .6, travel=1.0),
        st(["published"], [1.4, 11.0, 1.4], [1.45, 7.5, 1.0], 42, "yes_expert", "M", ["form", "yes_expert"], 1.8, travel=1.3, creep=.0015, purpose="the YES expert with the survey form: he ticks YES"),
    ]},
    {"id": "t11_last", "place": "hall", "stations": [
        st(["expert", 1], [.3, 6.95, 1.55], [.2, 9.0, 1.65], 24, "researcher", "M", ["researcher", "board"], .9, creep=0.002, purpose="LAST FRAME: the Researcher's smug face in the aisle, the board of nonsense behind him"),
    ]},
]

# ---------------------------------------------------------------- events (sets)
ev("hall", 1088, 1104, "house", 0, 1); ev("hall", 1176, 1179, "house", 1, 0)
ev("hall", 936, 962, "minutes", 0, 60)
ev("hall", 1020, 1052, "board", 1, 2)
ev("hall", 1870, 1890, "house", 0, 1); ev("hall", 2013, 2017, "tick", 0, 1)
ev("corridor", 703, 722, "doors", 0, 1)
PLACES["office"]["events"] += [
    {"f0": 250, "f1": 282, "obj": "circle", "from": 0, "to": 1}, {"f0": 292, "f1": 310, "obj": "word", "from": 0, "to": 1},
    {"f0": 372, "f1": 386, "obj": "plate", "from": 0, "to": 1}, {"f0": 400, "f1": 436, "obj": "resume", "from": 0, "to": 1},
    {"f0": 526, "f1": 552, "obj": "zero", "from": 0, "to": 1}]

# ---------------------------------------------------------------- sentences (story gates)
def S(text, i0, i1, subject, nouns): return {"text": text, "words": [i0, i1], "subject": subject, "nouns": [{"word": w, "show": s} for w, s in nouns]}
SENT = [
    S("A researcher paid an actor to lecture a room of experts in total nonsense.", 0, 13, "actor", [("researcher", "researcher"), ("actor", "actor"), ("experts", "rows"), ("nonsense", "board")]),
    S("The actor gets one magazine article about the math of games, and that's it.", 14, 27, "actor", [("magazine", "magazine")]),
    S("So the researcher coaches him to talk in circles, invent words, and contradict himself.", 28, 41, "researcher", [("circles", "office_board"), ("words", "office_board")]),
    S("He even gets a fake name and a fake resume that sounds super impressive.", 42, 55, "actor", [("name", "plate"), ("resume", "resume")]),
    S("The rule is simple. One hour of talking and zero real meaning.", 56, 67, "researcher", [("hour", "office_clock"), ("zero", "office_board")]),
    S("But the actor stares at him and says, they'll catch me in five minutes.", 68, 81, "actor", []),
    S("The researcher just smiles and sends him into a room of experts on the mind.", 82, 96, "researcher", [("room", "doors")]),
    S("These people listen to confusing talk all day long.", 97, 105, "rows", []),
    S("So the actor walks out, waves his hands, cracks jokes, and talks for 60 minutes.", 106, 120, "actor", [("60", "hall_clock")]),
    S("Then he takes questions for 30 more, and every answer is even more nonsense.", 121, 134, "actor", [("nonsense", "board")]),
    S("At the end, every single person in room one says he made them think.", 135, 148, "rows", []),
    S("Then room two watches a tape, and most of them love it too.", 149, 161, "tape_tv", [("tape", "tape_tv")]),
    S("One of them even complains too much gesturing.", 162, 169, "complainer", []),
    S("Then room three, a class of teachers and school bosses, calls him extremely articulate.", 170, 183, "principal", [("teachers", "teach2")]),
    S("You see, your brain can't always check what someone is saying.", 184, 194, "exp3", []),
    S("So it checks how they're saying it instead.", 195, 202, "exp3", []),
    S("It's like a cooking show with a super happy chef.", 203, 212, "chef", [("chef", "chef")]),
    S("You're sure the food is amazing, but you never taste a single bite.", 213, 225, "viewer", [("food", "living_tv"), ("bite", "fork")]),
    S("A warm voice, big gestures, and a few jokes feel exactly like learning.", 226, 238, "actor", []),
    S("But then the survey asks one little question.", 239, 246, "researcher", []),
    S("Have you read his published work?", 247, 252, "yes_expert", []),
    S("And one person checks yes for an expert who doesn't even exist.", 253, 264, "yes_expert", []),
]

# ---------------------------------------------------------------- effects, moods, sound
FX = [
    {"at": 96, "kind": "dust", "on": "board"}, {"at": 150, "kind": "stamp", "on": "magazine"}, {"at": 384, "kind": "glint", "on": "plate"},
    {"at": 436, "kind": "paper", "on": "resume"}, {"at": 536, "kind": "dust", "on": "office_board"}, {"at": 630, "kind": "sweat", "pos": [.45, -.75, 1.65]},
    {"at": 720, "kind": "glow", "on": "doors"}, {"at": 908, "kind": "spark", "pos": [-2.2, 6.55, 1.15]}, {"at": 948, "kind": "glint", "on": "hall_clock"},
    {"at": 1058, "kind": "spark", "on": "board"}, {"at": 1108, "kind": "paper", "on": "rows"}, {"at": 1162, "kind": "glint", "pos": [2.2, 6.55, 1.75]},
    {"at": 1214, "kind": "glow", "on": "tape_tv"}, {"at": 1308, "kind": "smoke", "pos": [199.25, 3.7, 1.45]}, {"at": 1439, "kind": "glint", "pos": [299.3, 6.15, 1.5]},
    {"at": 1588, "kind": "glow", "pos": [.35, 11.65, 1.85]}, {"at": 1655, "kind": "steam", "on": "roast"}, {"at": 1700, "kind": "glow", "on": "living_tv"},
    {"at": 1772, "kind": "glow", "pos": [.35, 11.65, 1.9]}, {"at": 2020, "kind": "stamp", "pos": [1.45, 7.35, 1.0]},
]
MOODS = [{"at": a, "look": l} for a, l in [(0, "warm"), (94, "warm"), (148, "gold"), (279, "warm"), (383, "gold"), (589, "cold"), (650, "cold"), (722, "warm"), (936, "warm"), (1103, "warm"), (1214, "blue"),
                                             (1308, "cold"), (1345, "warm"), (1439, "gold"), (1532, "spot"), (1655, "warm"), (1700, "warm"), (1751, "blue"), (1772, "warm"), (1927, "spot"), (2020, "gold"), (2079, "warm")]]
SOUND = [{"at": a, "name": n} for a, n in [(0, "hall_room_tone_murmur"), (16, "envelope_bills_flick"), (148, "magazine_flop_on_desk"), (250, "chalk_squeak_circle"), (292, "chalk_tap_word"),
    (380, "brass_plate_slide"), (400, "typewriter_ding_and_page_unroll"), (504, "clock_tick"), (531, "chalk_squeak_zero"), (565, "fluorescent_hum"), (713, "door_push_bar_swing"),
    (720, "hall_murmur_swell"), (908, "audience_laugh"), (936, "clock_spin"), (1103, "applause_big"), (1184, "tape_machine_whirr"), (1241, "soft_applause"), (1336, "classroom_morning_birds"),
    (1598, "studio_sizzle"), (1655, "sizzle_ding"), (1678, "tv_hum_night"), (1751, "fork_clink_empty"), (1895, "paper_rustle_forms"), (2020, "pen_tick"), (2079, "sting_end")]]

film = {
    "title": "The Expert Who Said Nothing (rough board)", "fps": 30, "size": [1080, 1920], "words": "voice/words.json", "end": END,
    "tween": {"frames": 6, "ease": "out", "face_frames": 0, "ones": True}, "auto_view": False,
    "puppet_pkg": ["cast", "../../templates/vector2d_characters/code"],
    "kit3d": {"pbr": True, "relief": True}, "face_shadow": True,
    "faces_ep": {"wow": {"eyes": "wideXL", "brows": [[18, -2, 9, 1.1], [20, -2, 9, 1.1]], "mouth": "gaspXL"},
                 "adore": {"eyes": "closed", "brows": [[6, -4, 5], [6, -4, 5]], "mouth": "smileSmall"},
                 "sour": {"eyes": "lidHalf", "brows": [[-6, 6, 0, 1.15], [-5, 7, 0, 1.15]], "mouth": "flatXL"}},
    "costume_shade": {"amount": .45, "start": .35, "cool": .15, "smooth": 40, "keep_drawn_light": True},
    "camera_idea": {"name": "One take per room that flies and rests", "why": "CB: fewer cuts; each place is one take", "signature": "the chalkboard of nonsense: it opens the film, it fills, it closes the film behind the smug Researcher"},
    "cast": CAST, "places": PLACES, "props": PROPS, "takes": TAKES, "kicks": [{"at": 150, "amp": .4}, {"at": 908, "amp": .3}, {"at": 2020, "amp": .4}], "transitions": [], "blends": [], "highlights": [],
    "acts": ACTS, "hand_at": [], "held3d": [{"who": "viewer", "obj": "fork", "module": "sets/living.js", "builder": "buildFork", "grip": "raise", "hand": "R"}] + [{"who": w, "obj": "form", "module": "sets/hotel.js", "builder": "buildForm", "grip": "raise", "hand": "R"} for w in ["researcher", "yes_expert", "exp3", "exp1", "exp9", "exp8"]],
    "sentences": SENT, "fx": FX, "moods": MOODS, "sound": SOUND, "post": {"dof": .2, "dust": 1, "bloom": 1, "vignette": 1},
}
json.dump(film, open(os.path.join(HERE, "film.json"), "w"), indent=1)
print("film.json: %d frames, %d acts, %d takes, %d stations" % (END, len(ACTS), len(TAKES), sum(len(t["stations"]) for t in TAKES)))

# ---- second pass: a character is drawn only while he stands in the place on screen (no one seen through a wall, none parked in view)
import sys; sys.path.insert(0, os.path.join(HERE, "..", "..", "tools")); import film_plan as FP
XR = {"hall": (-50, 50), "corridor": (-50, 50), "office": (50, 150), "taperoom": (150, 250), "classroom": (250, 350), "studio": (350, 450), "living": (450, 550)}
_F = FP.load(os.path.join(HERE, "film.json")); _cam, _takes = FP.bake_camera(_F); _perf = _F["_perf"]; _n = len(_cam)
_into_hall = next(tk["_S"][si]["_depart"] for tk in _takes if tk["id"] == "t3_corridor" for si, x in enumerate(tk["_S"]) if x["at"] == ["sends"])
def _inplace(p, place, f):
    x0, x1 = XR[place]
    if not (x0 <= p[0] <= x1): return False
    if place == "corridor" and p[1] > 0 and f < _into_hall: return False   # the hall audience appears as the camera heads for the doors
    return True

# ---- seat pass: every seated person turns with the camera round his chair (all chairs face +Y). The view comes from the angle between the
# chair's facing and the lens (front < 40 deg, 3/4 < 75, side < 115, else back, 6 deg of hysteresis); the card sits on the near side of the seat:
# at the front edge when seen from the front, toward the lens from the side, over the seat centre from behind (the chair back then covers his back).
import math
SEAT_ACTS = 0
BACKS = {"chair": [(.23, -.19), (-.23, -.19), (.23, -.34), (-.23, -.34)], "sofa": [(.45, -.1), (-.45, -.1), (.45, -.42), (-.45, -.42)]}   # seat-local back corners (x, y)
FRONTS = {"chair": [(.23, .22), (-.23, .22)], "sofa": [(.45, .33), (-.45, .33)]}   # seat-local front corners of the cushion
def _seat_at(who, f):
    cur = None
    for f0, xy in SEATS.get(who, []):
        if f0 <= f: cur = xy
    return cur
for who in SEATS:
    pv, pdir, ppos = None, None, None
    for f in range(_n):
        xy = _seat_at(who, f); pl = _cam[f]["place"]
        if xy is None or not (XR[pl][0] <= xy[0] <= XR[pl][1]): pv = None; ppos = None; continue
        cx, cy = _cam[f]["pos"][0] - xy[0], _cam[f]["pos"][1] - xy[1]; a = abs(math.degrees(math.atan2(cx, cy)))
        lim = [40, 75, 115]; order = ["front", "34", "side", "back"]
        v = order[sum(a > L for L in lim)]
        if pv in order:                                             # hysteresis: stay unless clearly past the line
            k = order.index(pv)
            lo = lim[k - 1] - 6 if k > 0 else -1; hi = lim[k] + 6 if k < 3 else 999
            if lo < a <= hi: v = pv
        d = -1 if cx > 0 else 1
        ca = math.cos(math.radians(a)); sa = math.sin(math.radians(a))
        # the card stands IN the chair (CB 3D world style: seated cards overlapped by 3D props): 5 cm off the seat centre toward the lens, so the
        # seat cushion's front overlaps the hips and the chair back stays behind the body; from behind, over the seat centre (the back hides it)
        # ... but never with the chair back crossing the card: the back's corners (seat-local, the back at -Y) are projected on the lens direction;
        # seen from the front half the card stands 4 cm in front of the nearest corner (at least 5 cm off the centre), from behind 4 cm behind
        # the farthest one, so the back is wholly in front of him (it covers his back) or wholly behind him (frame_checks body_in_mesh)
        dn = math.hypot(cx, cy) or 1.0; ux, uy = cx / dn, cy / dn
        corners = BACKS.get(xy[3] if len(xy) > 3 else "chair")
        pr = [px * ux + py * uy for px, py in corners]
        o5 = max(.05, max(pr) + .04) if v != "back" else min(0.0, min(pr) - .04)
        if v in ("front", "34"):                                    # seen from the front: he sits ON the cushion's front edge, legs hanging in
            fr = [px * ux + py * uy for px, py in FRONTS.get(xy[3] if len(xy) > 3 else "chair")]   # front of it (never sunk behind the edge)
            o5 = max(o5, max(fr) + .02)
        pos = [round(xy[0] + o5 * ux, 3), round(xy[1] + o5 * uy, 3), 0]
        if v != pv or (v in ("34", "side") and d != pdir):
            ACTS.append({"who": who, "at": max(0, f - 1) if ppos is None else f, "view": v, "dir": d}); SEAT_ACTS += 1; pv, pdir = v, d
        if ppos is None or math.hypot(pos[0] - ppos[0], pos[1] - ppos[1]) > .03:
            ACTS.append({"who": who, "at": max(0, f - 1) if ppos is None else f, "pos": pos, "move_s": .04, "linear": True}); SEAT_ACTS += 1; ppos = pos   # on a cut: in place one frame early, so the first frame is right
print("seat pass: %d acts" % SEAT_ACTS)
for who in _perf:
    prev = None
    for f in range(_n):
        pl = _cam[f]["place"]; a = FP.perf_at(_perf[who], f)["pos"]; b = FP.perf_at(_perf[who], min(_n - 1, f + 2))["pos"]
        v = _inplace(a, pl, f) or _inplace(b, pl, f)
        if v != prev: ACTS.append({"who": who, "at": f, "visible": v}); prev = v
film["acts"] = ACTS
json.dump(film, open(os.path.join(HERE, "film.json"), "w"), indent=1)
print("visibility pass: %d acts" % len(ACTS))
