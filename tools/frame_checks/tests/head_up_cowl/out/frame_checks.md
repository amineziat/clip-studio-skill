# Frame checks: head_up_cowl/film.json

4 FAIL, 2 WARN, 57 PASS. 267 of 356 frames checked (camera rests: f47-62, f96-127, f184-205, f222-283, f298-331), cast mathematician, chief, rivets, 70.6 s.
Numbers: head_cut = % of head+hat inside the frame (100 = whole). body_side = % of the figure's width inside the frame. face_covered = face rays (head centre, two eyes) blocked by set geometry. feet = cm between the foot and the surface below (+ floats, - inside). body_in_mesh = % of the body (neck to sole) inside a solid set part (counter, table, tub, chair, cart).

| result | who | rest | check | number | worst at | bad frames | what | crop |
|---|---|---|---|---|---|---|---|---|
| FAIL | chief | f96-127 | head_cut | 41 % | f108 | 32/32 | cut by the left edge | [crop](frame_checks/FAIL_head_cut_chief_f00108.jpg) |
| FAIL | chief | f96-127 | body_side | 52 % | f110 | 32/32 | cut by the left edge | [crop](frame_checks/FAIL_body_side_chief_f00110.jpg) |
| FAIL | chief | f96-127 | face_covered | 2 rays | f113 | 19/32 | head centre INSIDE bomber_old_faithful/bomber_airframe/cowl_rear_03; in front: bomber_old_faithful/bomber_airframe/cowl_rear_03 | [crop](frame_checks/FAIL_face_covered_chief_f00113.jpg) |
| FAIL | mathematician | f96-127 | body_side | 84 % | f104 | 7/32 | cut by the right edge | [crop](frame_checks/FAIL_body_side_mathematician_f00104.jpg) |
| WARN | chief | f298-331 | body_side | 81 % | f331 | 3/34 | cut by the right edge (only 3 frames: WARN) |  |
| WARN | chief | f206-221 move | body_in_mesh | 5 % | f212 | 1/6 | inside bomber_OLD FAITHFUL/bomber_old_faithful/oleo_axle_fitting: torso-hips-thighs 5 %, legs 0 %, 3 cm of it in front of the card, 8 cm behind; cuts 24 % of the body width with 10 cm of oleo_axle_fitting running on behind the body (+3 more parts) (only 1 frames: WARN) |  |
| PASS | chief | f0 (first) | body_in_mesh | 0 % | f0 | 0/1 |  |  |
| PASS | chief | f0 (first) | body_side | 73 % | f0 | 0/1 | moving: cut by the left edge |  |
| PASS | chief | f0 (first) | head_cut | 88 % | f0 | 0/1 | moving: cut by the left edge |  |
| PASS | chief | f0 (first) | face_covered | 3 rays | f0 | 0/1 | moving: behind bomber_old_faithful/bomber_airframe/cowl_rear_03 (11 cm in front of the face) |  |
| PASS | chief | f0 (first) | feet | 0 cm | f0 | 0/1 | on apron_concrete |  |
| PASS | rivets | f0 (first) | body_in_mesh | 0 % | f0 | 0/1 |  |  |
| PASS | rivets | f0 (first) | body_side | 95 % | f0 | 0/1 | cut by the right edge |  |
| PASS | rivets | f0 (first) | head_cut | 100 % | f0 | 0/1 |  |  |
| PASS | rivets | f0 (first) | face_covered | 0 rays | f0 | 0/1 |  |  |
| PASS | rivets | f0 (first) | feet | 0 cm | f0 | 0/1 | on apron_concrete |  |
| PASS | chief | f1-46 move | body_in_mesh | 0 % | f1 | 0/16 |  |  |
| PASS | rivets | f1-46 move | body_in_mesh | 0 % | f1 | 0/19 |  |  |
| PASS | rivets | f47-62 | body_side | 6 % | f47 | 0/16 | cut by the right edge |  |
| PASS | rivets | f47-62 | feet | 0 cm | f47 | 0/16 | on apron_concrete |  |
| PASS | mathematician | f63-95 move | body_in_mesh | 0 % | f81 | 0/8 |  |  |
| PASS | chief | f63-95 move | body_in_mesh | 0 % | f81 | 0/7 |  |  |
| PASS | mathematician | f96-127 | body_in_mesh | 0 % | f96 | 0/32 |  |  |
| PASS | mathematician | f96-127 | face_covered | 0 rays | f96 | 0/32 |  |  |
| PASS | mathematician | f96-127 | feet | 0 cm | f96 | 0/32 | on briefcase_body/briefcase_pose/briefcase_body |  |
| PASS | chief | f96-127 | body_in_mesh | 0 % | f96 | 0/32 |  |  |
| PASS | mathematician | f96-127 | head_cut | 100 % | f104 | 0/32 |  |  |
| PASS | chief | f96-127 | feet | 0 cm | f112 | 0/32 | on apron_concrete |  |
| PASS | chief | f128-183 move | body_in_mesh | 0 % | f128 | 0/17 |  |  |
| PASS | rivets | f128-183 move | body_in_mesh | 0 % | f142 | 0/10 |  |  |
| PASS | mathematician | f128-183 move | body_in_mesh | 0 % | f154 | 0/19 | inside chock_rope_12: torso-hips-thighs 0 %, legs 4 %, 3 cm of it in front of the card, 4 cm behind; cuts 0 % of the body width |  |
| PASS | mathematician | f206-221 move | body_in_mesh | 0 % | f216 | 0/4 |  |  |
| PASS | rivets | f206-221 move | body_in_mesh | 0 % | f218 | 0/3 |  |  |
| PASS | mathematician | f222-283 | body_in_mesh | 0 % | f222 | 0/62 |  |  |
| PASS | mathematician | f222-283 | body_side | 100 % | f222 | 0/62 |  |  |
| PASS | mathematician | f222-283 | head_cut | 100 % | f222 | 0/62 |  |  |
| PASS | mathematician | f222-283 | face_covered | 0 rays | f222 | 0/62 |  |  |
| PASS | mathematician | f222-283 | feet | 0 cm | f222 | 0/62 | on apron_concrete |  |
| PASS | chief | f222-283 | body_in_mesh | 0 % | f222 | 0/62 |  |  |
| PASS | chief | f222-283 | body_side | 100 % | f222 | 0/62 |  |  |
| PASS | chief | f222-283 | head_cut | 100 % | f222 | 0/62 |  |  |
| PASS | chief | f222-283 | face_covered | 0 rays | f222 | 0/62 |  |  |
| PASS | rivets | f222-283 | body_in_mesh | 0 % | f222 | 0/62 |  |  |
| PASS | rivets | f222-283 | body_side | 100 % | f222 | 0/62 |  |  |
| PASS | rivets | f222-283 | head_cut | 100 % | f222 | 0/62 |  |  |
| PASS | rivets | f222-283 | face_covered | 0 rays | f222 | 0/62 |  |  |
| PASS | rivets | f222-283 | feet | 0 cm | f222 | 0/62 | on apron_concrete |  |
| PASS | chief | f222-283 | feet | 0 cm | f273 | 0/62 | on apron_concrete |  |
| PASS | mathematician | f284-297 move | body_in_mesh | 0 % | f284 | 0/8 |  |  |
| PASS | chief | f284-297 move | body_in_mesh | 0 % | f284 | 0/8 |  |  |
| PASS | rivets | f284-297 move | body_in_mesh | 0 % | f284 | 0/5 |  |  |
| PASS | mathematician | f298-331 | body_in_mesh | 0 % | f298 | 0/34 |  |  |
| PASS | mathematician | f298-331 | body_side | 100 % | f298 | 0/34 |  |  |
| PASS | mathematician | f298-331 | head_cut | 100 % | f298 | 0/34 |  |  |
| PASS | mathematician | f298-331 | face_covered | 0 rays | f298 | 0/34 |  |  |
| PASS | chief | f298-331 | body_in_mesh | 0 % | f298 | 0/34 |  |  |
| PASS | chief | f298-331 | face_covered | 0 rays | f298 | 0/34 |  |  |
| PASS | mathematician | f298-331 | feet | 0 cm | f301 | 0/34 | on apron_concrete |  |
| PASS | chief | f298-331 | feet | 0 cm | f330 | 0/34 | on apron_concrete |  |
| PASS | chief | f298-331 | head_cut | 99 % | f331 | 0/34 |  |  |
| PASS | mathematician | f332-354 move | body_in_mesh | 0 % | f332 | 0/4 |  |  |
| PASS | chief | f332-354 move | body_in_mesh | 0 % | f332 | 0/5 |  |  |
| PASS | rivets | f332-354 move | body_in_mesh | 0 % | f340 | 0/1 |  |  |
