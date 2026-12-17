"""HERO LAB film: the name plate and the fanfold resume alone on the desk, three close cameras. Not part of the film."""
import json, os
HERE = os.path.dirname(os.path.abspath(__file__)); EP = os.path.dirname(HERE)
F = json.load(open(os.path.join(EP, "film.json")))
CAMS = [([0.12, -0.32, 0.9], [0.25, 0.22, 0.8], 40), ([0.85, -0.55, 0.95], [0.55, 0.12, 0.45], 30), ([-0.3, -1.6, 1.4], [0.3, 0.3, 0.6], 26), ([0.9, 2.0, 1.25], [0, 0.5, 0.45], 28)]
st = [{"at": i * 10, "pos": p, "aim": a, "lens": l, "subject": "desk", "framing": "W", "shows": [], "hold": 1.0, "travel": .05, "purpose": "hero"} for i, (p, a, l) in enumerate(CAMS)]
film = {k: F[k] for k in ("title", "fps", "size", "words", "tween", "puppet_pkg", "kit3d", "face_shadow", "faces_ep", "costume_shade")}
film.update({"puppet_pkg": ["cast", "../../../templates/vector2d_characters/code"], "end": 40, "cast": {}, "acts": [], "takes": [{"id": "hero", "place": "herolab", "stations": st}], "hand_at": [], "held3d": [],
             "places": {"herolab": {"set": "herolab", "light": "interior", "backdrop": 5, "light_over": F["places"]["office"].get("light_over", {}), "state": {}, "events": []}},
             "props": {}, "sentences": [], "fx": [], "moods": [], "sound": [], "post": {"dof": 0, "dust": 0, "bloom": 1, "vignette": 1}, "kicks": [], "transitions": [], "blends": [], "highlights": []})
json.dump(film, open(os.path.join(HERE, "film_hero.json"), "w"), indent=1)
print("hero lab: 30 frames")
