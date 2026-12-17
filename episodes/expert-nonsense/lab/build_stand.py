"""LAB (standing): actor + researcher in side / 3/4 / front with one camera. Not part of the film."""
import json, os, sys
HERE = os.path.dirname(os.path.abspath(__file__)); EP = os.path.dirname(HERE)
F = json.load(open(os.path.join(EP, "film.json")))
SEQ = sys.argv[1].split(",") if len(sys.argv) > 1 else ["still", "magazine", "chalk", "circle"]
L = 60; acts, keys = [], set()
WHO = [("actor", -1.0, "side"), ("researcher", 0, "34"), ("principal", 1.0, "front")]
st = []
for bi, mv in enumerate(SEQ):
    f0 = bi * L
    st.append({"at": f0, "pos": [0, 4.6, 1.3], "aim": [0, 1, 1.0], "lens": 30, "subject": "actor", "framing": "W", "shows": [], "hold": 2.0, "travel": .1, "purpose": mv})
    for who, x, vw in WHO:
        k = "%s.a.%d.%d" % (mv, bi, L); keys.add(k)
        acts.append({"who": who, "at": f0, "pos": [x, 1.2, 0], "view": vw, "dir": 1, "pose": "m:nx/" + k + "+props", "face": "k:happy"})
cast = {w: F["cast"][w] for w, _, _ in WHO}
film = {k: F[k] for k in ("title", "fps", "size", "words", "tween", "puppet_pkg", "kit3d", "face_shadow", "faces_ep", "costume_shade")}
film.update({"puppet_pkg": ["cast", "../../../templates/vector2d_characters/code"], "end": len(SEQ) * L, "cast": cast, "acts": acts, "takes": [{"id": "lab", "place": "lab", "stations": st}], "hand_at": [], "held3d": [],
             "places": {"lab": {"set": "lab", "light": "interior", "backdrop": 5, "light_over": F["places"]["hall"]["light_over"], "state": {}, "events": []}},
             "props": {}, "sentences": [], "fx": [], "moods": [], "sound": [], "post": {"dof": 0, "dust": 0, "bloom": 1, "vignette": 1}, "kicks": [], "transitions": [], "blends": [], "highlights": []})
json.dump(film, open(os.path.join(HERE, "film_stand.json"), "w"), indent=1)
open(os.path.join(EP, "moves", "nx_keys.mjs"), "w").write("export default " + json.dumps(sorted(keys)) + ";\n")
print("lab stand:", len(SEQ) * L, "frames")
