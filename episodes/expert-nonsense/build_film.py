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
             "light_over": {"amb": "#d9bf9a", "ai": 1.55, "hor": "#3a2a20", "tint": "#fff2e2", "card_shade": CS}, "state": {"house": 0, "doors": 0, "board": 1, "minutes": 0}, "events": []},
    "corridor": {"set": "hotel", "mode": "corridor", "light": "interior", "backdrop": 5,
                 "light_over": {"amb": "#c8dcea", "ai": 1.5, "hor": "#2a3036", "tint": "#f2f8ff", "card_shade": CS}, "state": {"house": 0, "doors": 0, "board": 1, "flicker": 1}, "events": []},
    "office": {"set": "office", "light": "golden", "backdrop": 4,
               "light_over": {"amb": "#e8caa0", "ai": 1.5, "hor": "#5a4030", "tint": "#fff0dc", "card_shade": CS}, "state": {}, "events": []},
    "taperoom": {"set": "taperoom", "light": "night", "backdrop": 5,
                 "light_over": {"amb": "#7a8ad0", "ai": 1.6, "hor": "#101830", "tint": "#dfe8ff", "card_shade": CS}, "state": {}, "events": []},
    "classroom": {"set": "classroom", "light": "morning", "backdrop": 6,
                  "light_over": {"amb": "#dce6f0", "ai": 1.6, "hor": "#a8c0d8", "tint": "#fffaf0", "card_shade": CS}, "state": {}, "events": []},
    "studio": {"set": "studio", "light": "interior", "backdrop": 6,
               "light_over": {"amb": "#e8dcf0", "ai": 1.1, "hor": "#18141c", "tint": "#ffffff", "card_shade": CS}, "state": {}, "events": []},
    "living": {"set": "living", "light": "night", "backdrop": 4,
               "light_over": {"amb": "#8a8ac8", "ai": 1.5, "hor": "#101830", "tint": "#ffe8d8", "card_shade": CS}, "state": {}, "events": []},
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
SEAT = {  # who: (x, row y) in the hall
    "exp3": (-1.4, 7.5), "exp1": (-2.2, 7.5), "exp5": (-3.0, 7.5), "yes_expert": (1.4, 7.5), "exp9": (2.2, 7.5), "exp8": (3.0, 7.5),
    "exp2": (-1.4, 6.5), "exp4": (-2.2, 6.5), "exp7": (2.2, 6.5), "exp10": (3.0, 6.5),
    "teach1": (-1.4, 5.5), "teach4": (-2.2, 5.5), "teach6": (1.4, 5.5), "teach5": (2.2, 5.5)}
def hall_seat(who): x, y = SEAT[who]; return [x, y + .2, 0]
TAPE = {"complainer": (200.7, 3.7), "exp2": (198.3, 3.7), "exp6": (199.9, 3.7), "exp8": (199.1, 3.7), "exp10": (198.3, 2.6)}
CLASS = {"teach1": (297.6, 4.9), "teach2": (298.9, 4.9), "teach3": (301.1, 4.9), "teach4": (297.6, 3.7), "teach5": (298.9, 3.7), "teach6": (301.1, 3.7), "exp7": (302.4, 3.7), "exp1": (302.4, 4.9)}
PARK = [900, 900, 0]                                  # off every set (a character not in the scene)

# shot boundaries (frames): where each take starts
T_OFFICE, T_CORR, T_HALL2, T_TAPE, T_CLASS, T_BRAIN, T_STUDIO, T_LIVING, T_HALL3 = 118, 565, 772, 1180, 1330, 1462, 1598, 1678, 1762

# --- audience in the hall: seated front view (the camera mostly looks from the stage) ---
for who in ("teach2", "teach3", "exp6"):
    act(who, 0, pos=PARK, view="front", pose="sit_chair", face="standard")   # classroom only
for who in SEAT:
    act(who, 0, pos=hall_seat(who), view="front", pose="sit_chair", face="k:concentrate" if who.startswith("exp") else "standard")
# room one listens: small varied faces through the lecture
for i, who in enumerate(["exp1", "exp3", "exp5", "exp9", "exp8", "yes_expert", "exp2", "exp6", "exp7", "exp10"]):
    act(who, 70 + i * 3, face="k:think" if i % 3 == 0 else "k:wow" if i % 3 == 1 else "k:concentrate")

# ---- THE ACTOR
act("actor", 0, pos=[.35, 11.65, .45], view="front", dir=1, pose="m:cheer/B", face="k:excited", note="FRAME 0: arms wide in the spot, the board of nonsense behind him")
act("actor", 22, face="k:slyWink", note="the wink to the Researcher on 'paid'")
act("actor", 40, face="k:excited", pose="m:board/A", view="side", dir=1, note="lectures at the board")
act("actor", 94, face="k:proud")
# office
tp("actor", T_OFFICE, [99.35, 1.85, 0], view="side", dir=1, pose="stand", face="k:skeptical")
act("actor", 150, face="k:wow", pose="hold_out", prop="notebook", hand="R", note="lifts the magazine: thin as a leaf")
act("actor", 182, face="k:skeptical", pose="hold_up", note="holds it up to the light")
act("actor", 213, face="k:sour", pose="m:shrug/A", prop=None)
tp("actor", 236, [101.95, 3.05, 0], view="side", dir=1, pose="stand", face="k:concentrate")
act("actor", 262, pose="point_up", face="k:concentrate", note="traces the circle in the air")
act("actor", 300, pose="m:react/idea", view="34", face="k:happy", note="reads the invented word, delighted")
act("actor", 322, pose="point_out", view="front", dir=-1, face="k:proud", note="points LEFT with conviction")
act("actor", 333, pose="point_out", dir=1, face="k:proud", note="then RIGHT")
act("actor", 344, pose="shrug", face="k:confused", note="both at once")
tp("actor", 360, [99.05, 1.9, 0], view="side", dir=1, pose="stand", face="k:wow")
act("actor", 385, face="k:happy")
act("actor", 420, pose="hands_hips", face="k:proud", note="puffs out his chest at the long resume")
act("actor", 466, face="k:think")
act("actor", 535, face="k:nervous")
# corridor
tp("actor", T_CORR, [.45, -.75, 0], view="side", dir=-1, pose="stand", face="k:worried")
act("actor", 589, face="k:scared", note="stares at the Researcher")
act("actor", 622, pose="finger_up", face="k:nervous", say=[76, 81], note="They'll catch me in five minutes!")
act("actor", 660, pose="m:wait/B", face="k:scared")
act("actor", 713, pose="stand", view="back", face="k:scared", note="pushed through the doors")
act("actor", 716, pos=[.3, 1.6, 0], walk=True, move_s=1.2)
# hall: lecture
tp("actor", T_HALL2, [4.3, 11.9, .45], view="side", dir=-1, pose="stand", face="k:nervous")
act("actor", 852, pos=[.35, 11.65, .45], walk=True, move_s=1.0, face="k:proud", note="walks out on stage, confidence switching on")
act("actor", 880, pose="m:wave/A", view="front", face="k:excited", note="waves his hands like a conductor")
act("actor", 902, pose="point_out", dir=-1, face="k:wink", note="points at the front row and winks")
act("actor", 930, pose="m:cheer/B", face="k:happy")
act("actor", 975, pose="point_out", dir=-1, face="k:browUp", note="picks a question")
act("actor", 1010, pos=[.85, 12.05, .45], move_s=.4, pose="m:board/A", view="side", dir=1, face="k:concentrate", note="answers on the board")
act("actor", 1060, pose="m:cheer/B", view="front", face="k:proud")
act("actor", 1105, pose="m:wave/A", face="k:happy", note="bows to the applause")
# brain + return (hall)
act("actor", T_BRAIN, pos=[.35, 11.65, .45], move_s=.04, linear=True, pose="m:wave/A", view="front", face="k:excited")
act("actor", T_HALL3, pose="m:cheer/B", face="k:happy", note="warm voice, big gestures")
act("actor", 1795, face="k:wink")
act("actor", 1830, face="k:excited", pose="m:wave/A")
act("actor", 1880, pos=[-4.6, 12.4, .45], walk=True, move_s=1.5, view="side", dir=-1, pose="stand", face="k:happy", note="leaves the stage after the talk")

# ---- THE RESEARCHER
act("researcher", 0, pos=[3.75, 12.6, .45], view="front", dir=-1, pose="hold_out", prop="notebook", hand="L", face="k:smug", note="in the wings with the cash envelope")
act("researcher", 40, face="k:smirk", pose="m:thumbs/A", prop=None)
tp("researcher", T_OFFICE, [100.35, 3.4, 0], view="front", pose="stand", face="k:smug")
act("researcher", 140, pose="hold_out", face="k:smug", note="drops one magazine on the desk")
act("researcher", 200, pose="m:shrug/B", face="k:smirk", note="that's all")
tp("researcher", 236, [102.45, 2.05, 0], view="side", dir=1, pose="m:board/A", face="k:concentrate", note="draws the circle of arrows")
act("researcher", 288, pose="write", face="k:smug", note="writes FLUMMOXIMATION")
act("researcher", 320, pose="stand", view="34", face="k:smirk")
tp("researcher", 360, [100.35, 3.4, 0], view="front", pose="push", face="k:proud", note="slides the name plate across")
act("researcher", 398, pose="m:write/A", face="k:smug", note="pulls the resume out of the typewriter")
act("researcher", 462, pose="finger_up", face="k:smug", note="the rule")
act("researcher", 495, pos=[100.75, 4.55, 0], move_s=.4, view="side", dir=1, pose="point_up", face="k:smug", note="taps the clock")
act("researcher", 522, pos=[102.3, 2.05, 0], move_s=.35, pose="m:board/A", face="k:concentrate", note="chalks the zero")
tp("researcher", T_CORR, [-1.0, -1.45, 0], view="side", dir=1, pose="stand", face="k:smug")
act("researcher", 632, face="k:skeptical", note="looks at the five fingers")
act("researcher", 690, face="k:smirk", view="front", note="just smiles")
act("researcher", 706, pose="push", view="side", dir=1, face="k:smug", note="pushes the doors and the actor")
act("researcher", T_HALL2, pos=[6.1, 8.3, 0], move_s=.04, linear=True, view="side", dir=-1, pose="stand", face="k:smug", note="by the side door")
act("researcher", T_TAPE, pos=PARK, move_s=.04, linear=True)
act("researcher", T_HALL3, pos=[5.3, 8.4, 0], move_s=.04, linear=True, view="side", dir=-1, pose="stand", face="k:smug")
act("researcher", 1880, pos=[3.6, 8.25, 0], walk=True, move_s=.8, pose="hold_out", prop="form", hand="R", face="k:happy", note="hands out the survey forms along row one")
act("researcher", 1990, pos=[.15, 9.0, 0], move_s=.04, linear=True, view="front", pose="cool", prop=None, face="k:smug", note="LAST FRAME: in the aisle, the board of nonsense behind him, arms folded")
act("researcher", 2050, face="k:glanceCam")
act("researcher", 2066, face="k:smug")

# ---- room one reactions
act("exp4", 776, face="k:sleepy", pose="sit_chair", note="the dozer, chin down")
act("exp4", 906, face="k:shocked", note="wakes with a jerk on the joke")
for i, who in enumerate(["exp1", "exp3", "exp5", "exp9", "yes_expert", "exp8"]):
    act(who, 906 + 2 * i, face="k:laugh", pose="sit_chair")
    act(who, 935 + 3 * i, face="k:happy")
for i, who in enumerate(["exp2", "exp6", "exp7", "exp10", "teach1", "teach4", "teach6", "teach5", "exp1", "exp9", "exp3"]):
    act(who, 976 + 2 * i, pose="point_up", face="k:excited", note="hands up for questions")
    act(who, 1018 + 2 * i, pose="sit_chair", face="k:think")
act("exp3", 1052, face="k:wow", note="the questioner, deeply impressed")
for i, who in enumerate(SEAT):
    act(who, 1098 + (i * 3) % 9, pose="clap", face="k:excited" if i % 2 else "k:happy", note="everyone stands and applauds")
act("exp6", 1142, pose="sit_chair", face="k:happy", note="sits back down")
act("exp7", 1144, pose="sit_chair", face="k:happy")
act("exp9", 1150, pose="finger_up", face="k:think", note="taps his temple: it made him think")
for who in SEAT:
    act(who, T_TAPE - 2, pose="sit_chair", face="k:concentrate")

# ---- room two (tape room)
act("complainer", 0, pos=PARK, view="front", pose="sit_chair", face="k:sour")
for who, (x, y) in TAPE.items():
    tp(who, T_TAPE, [x, y + .2, 0], view="back", pose="sit_chair", face="k:concentrate")
for i, who in enumerate(["exp2", "exp6", "exp8", "exp10", "exp5"]):
    act(who, 1232 + 3 * i, view="front", pose="clap" if i % 2 else "sit_chair", face="k:happy")
act("complainer", 1232, view="front", face="k:sour", pose="sit_chair")
act("complainer", 1276, view="side", dir=1, pose="point_out", face="k:skeptical", say=[166, 169], note="Too much gesturing.")
act("complainer", 1312, pose="sit_chair", face="k:sour")
for who in TAPE:
    if who in SEAT: tp(who, T_CLASS, hall_seat(who), view="front", pose="sit_chair", face="k:concentrate")
act("complainer", T_CLASS, pos=PARK, move_s=.04, linear=True)

# ---- room three (classroom)
for who, (x, y) in CLASS.items():
    tp(who, T_CLASS, [x, y + .12, 0], view="front", pose="sit_chair", face="k:concentrate")
act("principal", 0, pos=PARK, view="front", pose="stand", face="k:happy")
tp("principal", T_CLASS, [300.2, 6.3, 0], view="front", pose="stand", face="k:happy")
act("principal", 1415, pose="hand_mouth", face="k:adore", say=[182, 183], note="extremely articulate")
act("principal", 1442, pose="write", prop="notebook", hand="R", face="k:happy", note="writes it on her form")
for i, who in enumerate(CLASS):
    act(who, 1378 + 3 * i, face="k:happy" if i % 2 else "k:think")
for who in CLASS:
    if who not in SEAT: tp(who, T_BRAIN, PARK); continue
    tp(who, T_BRAIN, hall_seat(who), view="front", pose="sit_chair", face="k:concentrate")
act("principal", T_BRAIN, pos=PARK, move_s=.04, linear=True)
act("exp3", T_BRAIN, face="k:wow", note="open-mouthed attention, the words float past unread")
act("exp3", 1552, view="back", note="over his shoulder: his eyes follow the hands")
act("exp3", T_STUDIO, view="front")

# ---- analogy: chef + viewer
act("chef", 0, pos=PARK, view="front", pose="stand", face="k:happy")
tp("chef", T_STUDIO, [400.0, 4.12, 0], view="front", pose="m:cheer/A", face="k:excited")
act("chef", 1648, pose="m:thumbs/B", face="k:laugh", note="thumbs up to the studio camera")
act("chef", T_LIVING, pos=PARK, move_s=.04, linear=True)
act("viewer", 0, pos=PARK, view="side", dir=1, pose="stand", face="k:happy")
tp("viewer", T_LIVING, [499.8, 3.1, 0], view="side", dir=1, pose="lean_in", face="k:adore", note="nose on the TV glass")
act("viewer", 1722, pose="hold_up", prop="fork", hand="R", face="k:sad", note="lifts his fork: empty")
act("viewer", 1752, face="k:teary")
act("viewer", T_HALL3, pos=PARK, move_s=.04, linear=True)
act("exp9", T_HALL3, pos=[3.8, 7.7, 0], move_s=.04, linear=True, note="end: moved one seat along, so the YES expert sits alone in the medium")

# ---- the return to the hall: room one glowing, the notebook, the survey, the YES
for who in SEAT:
    act(who, T_HALL3 + (sum(map(ord, who)) % 5), face="k:happy", pose="sit_chair")
act("exp1", 1858, face="k:proud", note="closes his notebook: a duck doodle, nothing else")
for i, who in enumerate(["exp3", "exp1", "yes_expert", "exp9", "exp8"]):
    act(who, 1905 + 4 * i, pose="hold_out", prop="form", hand="R", face="k:concentrate", note="the survey form")
act("yes_expert", 1956, pose="sit_chair", prop="form", hand="R", face="k:concentrate", note="reads the question on the form")
act("yes_expert", 1990, pose="sit_chair", prop="form", hand="R", face="k:concentrate")
act("yes_expert", 2018, face="k:proud", pose="m:thumbs/A", prop=None, note="ticks YES, nods proudly")

# ---------------------------------------------------------------- camera: takes and stations
def st(at, pos, aim, lens, subject, framing, shows, hold=.7, **k):
    s = {"at": at, "pos": pos, "aim": aim, "lens": lens, "subject": subject, "framing": framing, "shows": shows, "hold": hold}; s.update(k); return s
TAKES = [
    {"id": "t1_hook", "place": "hall", "stations": [
        st(0, [-0.9, 7.94, 1.25], [0.54, 12.32, 1.7], 24, "actor", "W", ["actor", "board", "researcher", "envelope"], .9, purpose="FRAME 0: the actor in the spot, arms wide, the board of nonsense, the Researcher in the wings with the envelope"),
        st(["experts"], [-1.7, 3.38, 2.1], [0.64, 10.43, 1.3], 28, "rows", "W", ["rows", "actor"], .25, travel=1.0, creep=.0008, purpose="rise back over the rows of experts"),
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
        st(["catch"], [2.31, -2.89, 1.25], [-.38, -1.18, 1.4], 24, "actor", "W", ["actor", "researcher"], .7, travel=.6),
        st(["sends"], [-0.2, -3.53, 1.25], [-1.27, -0.24, 1.35], 24, "doors", "W", ["doors", "actor", "researcher"], .3, travel=.6, creep=.0015),
        st(["mind"], [0.3, 1.8, 2.15], [1.5, 8.42, 1.2], 24, "rows", "W", ["rows", "actor"], .5, travel=1.1, lead=8, via=[[.15, -.6, 1.7]], creep=.0015, purpose="through the doors into the hall"),
    ]},
    {"id": "t4_lecture", "place": "hall", "stations": [
        st(["confusing"], [-4.9, 10.2, 1.7], [-0.33, 6.6, 0.95], 21, "exp4", "W", ["rows", "exp4", "exp1"], .5, creep=.0012),
        st(["walks"], [-4.7, 9.92, 1.35], [0.4, 11.65, 1.4], 24, "actor", "W", ["actor", "board"], .4, travel=1.5),
        st(["jokes"], [-3.7, 9.7, 1.4], [-1.54, 5.39, 1.2], 24, "exp4", "W", ["exp4", "exp1", "exp3", "rows", "hall_clock"], .24, travel=1.5),
        st(["60"], [-0.2, 5.27, 2.6], [0.4, 0.09, 3.25], 40, "hall_clock", "O", ["hall_clock"], .5, travel=1.0),
        st(["questions"], [-4.99, 12.56, 2.25], [.73, 5.82, .95], 24, "rows", "W", ["rows", "actor"], .6, travel=1.0, creep=.0015),
        st(["answer"], [-3.21, 10.43, 2.0], [1.69, 11.95, 1.9], 24, "actor", "W", ["actor", "board"], .4, travel=.8),
        st(["nonsense", 2], [.45, 9.45, 2.0], [1.5, 12.6, 2.1], 24, "board", "O", ["board", "actor"], .6, travel=.6),
    ]},
    {"id": "t4b_applause", "place": "hall", "stations": [
        st(["every", 2], [2.4, 12.5, 2.2], [2.4, 6.0, 1.0], 24, "rows", "W", ["rows"], .6, creep=.0008, purpose="the house lights come up: every expert stands and applauds"),
        st(["think"], [2.95, 9.66, 1.3], [2.6, 7.52, 1.15], 26, "exp9", "M", ["exp9"], .4, travel=.8),
    ]},
    {"id": "t5_tape", "place": "taperoom", "stations": [
        st(T_TAPE, [199.95, 4.2, 1.3], [199.93, 5.4, 1.22], 28, "tape_tv", "O", ["tape_tv"], .1),
        st(["tape"], [202.4, 3.0, 1.55], [199.6, 4.6, 1.0], 24, "tape_tv", "W", ["tape_tv", "recorder", "exp2", "complainer"], .5, travel=.9),
        st(["love"], [202.71, 4.61, 1.45], [199.4, 2.83, 1.0], 18, "exp6", "W", ["exp6", "exp8", "complainer"], .5, travel=1.0, creep=.0012),
        st(["complains"], [202.4, 4.4, 1.45], [200.5, 3.8, 1.1], 28, "complainer", "W", ["complainer"], .6, travel=.6),
    ]},
    {"id": "t6_class", "place": "classroom", "stations": [
        st(T_CLASS, [302.51, 0.45, 1.55], [299.1, 4.73, 1.1], 21, "principal", "W", ["teach1", "principal", "class_tv"], .5),
        st(["teachers"], [303.73, 0.95, 1.45], [299.83, 5.56, 1.05], 18, "teach2", "W", ["teach2", "teach3", "principal"], .5, travel=.8, creep=.0012),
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
        st(T_LIVING, [498.4, 2.2, 1.35], [500.4, 3.75, 1.1], 24, "viewer", "W", ["viewer", "living_tv"], .5),
        st(["taste"], [499.0, 2.0, 1.4], [500.1, 3.4, 1.15], 24, "viewer", "W", ["viewer", "fork"], .6, travel=.7),
    ]},
    {"id": "t10_end", "place": "hall", "stations": [
        st(T_HALL3, [-3.45, 10.55, 1.95], [0.4, 11.65, 1.65], 24, "actor", "W", ["actor", "board"], .6),
        st(["learning"], [-2.77, 10.5, 1.65], [-2.39, 7.49, 1.0], 21, "exp1", "W", ["exp1", "exp3"], .4, travel=2.0),
        st(["survey"], [2.1, 11.99, 2.3], [3.01, 7.85, 1.1], 21, "researcher", "W", ["researcher", "yes_expert", "exp9"], .6, travel=1.0),
        st(["published"], [1.4, 11.0, 1.4], [1.6, 7.5, 1.0], 42, "yes_expert", "M", ["form", "yes_expert"], 1.8, travel=1.3, creep=.0015, purpose="the YES expert with the survey form: he ticks YES"),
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
for who in _perf:
    prev = None
    for f in range(_n):
        pl = _cam[f]["place"]; a = FP.perf_at(_perf[who], f)["pos"]; b = FP.perf_at(_perf[who], min(_n - 1, f + 2))["pos"]
        v = _inplace(a, pl, f) or _inplace(b, pl, f)
        if v != prev: ACTS.append({"who": who, "at": f, "visible": v}); prev = v
film["acts"] = ACTS
json.dump(film, open(os.path.join(HERE, "film.json"), "w"), indent=1)
print("visibility pass: %d acts" % len(ACTS))
