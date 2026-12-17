"""LAB film: seating and acting moves on the real cast, three cameras (front from the stage side, 3/4, back). Not part of the film."""
import json, os, sys
HERE = os.path.dirname(os.path.abspath(__file__)); EP = os.path.dirname(HERE)
F = json.load(open(os.path.join(EP, "film.json")))
SEQ = sys.argv[1].split(",") if len(sys.argv) > 1 else ["listen", "laugh", "clap_rise", "handup", "think", "wow"]
L = 75                                                     # frames per beat
acts, keys = [], set()
WHO = [("exp1", -.8), ("yes_expert", 0), ("exp3", .8), ("exp5", -1.6), ("exp9", 1.6)]
VIEWS = [("f", [0, 4.2, 1.9], [0, 1, .8]), ("q", [2.9, 3.4, 1.7], [0, 1, .8]), ("b", [0, -2.4, 1.9], [0, 1, .8])]
takes, t = [], 0
for vi, (vw, cp, ca) in enumerate(VIEWS):
    st = []
    for bi, mv in enumerate(SEQ):
        f0 = t + bi * L
        st.append({"at": f0, "pos": cp, "aim": ca, "lens": 30, "subject": "exp1", "framing": "W", "shows": [], "hold": 2.0, "travel": .1, "purpose": mv})
        for i, (who, x) in enumerate(WHO):
            v = (i * 3 + bi) % 10; k = "%s.%s.%d.%d" % (mv, vw, v, L); keys.add(k)
            import math, os as _o
            OFF = float(_o.environ.get("LABOFF", ".22")); dx, dy = cp[0] - x, cp[1] - 1; n = math.hypot(dx, dy)
            off = OFF if vw in "fq" else 0.0                # front / 3/4: the card moved OFF metres toward the lens; back: over the seat centre
            acts.append({"who": who, "at": f0, "pos": [round(x + off * dx / n, 3), round(1 + off * dy / n, 3), 0], "view": {"f": "front", "q": "34", "b": "back"}[vw], "dir": -1 if vw == "q" else 1, "pose": "m:nx/" + k + "+props", "face": "k:laugh" if mv == "laugh" else "k:concentrate", "upright": True})
    takes.append({"id": "lab%d" % vi, "place": "lab", "stations": st}); t += len(SEQ) * L
cast = {w: F["cast"][w] for w, _ in WHO}
film = {k: F[k] for k in ("title", "fps", "size", "words", "tween", "puppet_pkg", "kit3d", "face_shadow", "faces_ep", "costume_shade", "held3d")}
film.update({"puppet_pkg": ["cast", "../../../templates/vector2d_characters/code"], "words": "voice/words.json", "end": t, "cast": cast, "acts": acts, "takes": takes, "hand_at": [],
             "places": {"lab": {"set": "lab", "light": "interior", "backdrop": 5, "light_over": F["places"]["hall"]["light_over"], "state": {}, "events": []}},
             "props": {}, "sentences": [], "fx": [], "moods": [], "sound": [], "post": {"dof": 0, "dust": 0, "bloom": 1, "vignette": 1}, "kicks": [], "transitions": [], "blends": [], "highlights": []})
film["held3d"] = [h for h in F.get("held3d", []) if h["who"] in cast]
for h in film["held3d"]: h["module"] = "sets/" + h["module"].split("/")[-1]
json.dump(film, open(os.path.join(HERE, "film.json"), "w"), indent=1)
open(os.path.join(EP, "moves", "nx_keys.mjs"), "w").write("export default " + json.dumps(sorted(keys)) + ";\n")
print("lab:", t, "frames,", len(keys), "move keys")
