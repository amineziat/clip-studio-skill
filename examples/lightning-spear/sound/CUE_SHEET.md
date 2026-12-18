# SOUND EVENTS: Why The Safest Tower Had A Spear On Top (the example film's sound design)

The sound designer's list for this 71.3 s film (2140 frames at 30 fps): what is heard and when. It shows how dense a
finished film is: 120 one-shots on 36 picture-plan rows, and 17 places, each with an ambience bed (40 layers in all),
running from the first frame to the last. No music.

Source: `sound_events.json` in this folder, in the format every episode uses (`out/plan/sound_events.json` from
film.json "sound": t in seconds, a plain name of what is heard, optional gain in dB, pan -1..+1 and a note).
The film was first mixed from the original author's private sample folder. Those clips are not shipped, so this sheet
no longer lists clip files, levels or the measurements of that mix. To hear it with free CC0 / public-domain samples,
the same way as any episode (it needs a voice.wav and words.json of the script in `../voice/`; only the script text ships):

```
python tools/sfx_pick.py plan examples/lightning-spear/sound/sound_events.json --words examples/lightning-spear/voice/words.json \
    --voice examples/lightning-spear/voice/voice.wav --out examples/lightning-spear/sound/sfx_plan.json
python tools/sfx_pick.py render examples/lightning-spear/sound/sfx_plan.json --out examples/lightning-spear/sound/stem_sfx.wav \
    --voice examples/lightning-spear/voice/voice.wav --mix examples/lightning-spear/sound/mix.wav
```

Levels are not written here: the mixer sets them (USER_RULES "NO MUSIC": one-shots about 3.5 LU under the voice while it
speaks, beds about 13 LU under, 4 dB further down under each spoken word, master -12 LUFS, true peak below -1 dBTP).
A bed layer's gain is relative to the loudest layer of its place.

## Places and ambience beds (17)
| frame | t (s) | place | layers (gain dB) |
|---|---|---|---|
| 0 | 0.00 | P1 roof and street at purple dusk: wind before the storm, swallows, the town below | `ambience_storm_wind` +0, `ambience_empty_street` -4, `ambience_swallows_birds` -6 |
| 270 | 9.00 | P3 church inside: room tone, dusk wind through the side door | `room_tone` +0, `ambience_storm_wind` -10 |
| 461 | 15.37 | P4 rival hill, bright morning: hill birds, light wind | `ambience_morning_birds` +0, `ambience_forest_birds` -4, `ambience_storm_wind` -10 |
| 600 | 20.00 | P5 bell chamber, morning: wind through the arches, birds outside | `ambience_storm_wind` +0, `ambience_morning_birds` -6 |
| 661 | 22.03 | P2 market at golden noon: market crowd | `ambience_market_crowd` +0, `ambience_forest_birds` -13 |
| 779 | 25.97 | P2 arcade, spring drizzle: drizzle on awnings, people under the arcade | `ambience_drizzle_on_umbrella` +0, `ambience_market_crowd` -8 |
| 937 | 31.23 | P1b church steps: drizzle easing, birds coming back | `ambience_drizzle_on_umbrella` +0, `ambience_morning_birds` -3 |
| 1087 | 36.23 | P6 vineyard ridge, summer: rain in sheets, wind | `ambience_rain` +0, `ambience_rain_in_trees` -4, `ambience_storm_wind` -7 |
| 1190 | 39.67 | P5 bell chamber in the storm: rain and wind through the arches | `ambience_rain` +0, `ambience_storm_wind` -2 |
| 1272 | 42.40 | P2 square, autumn night storm: rain on stone, wind | `ambience_rain` +0, `ambience_storm_wind` -4 |
| 1338 | 44.60 | P4 cypress road, night storm: rain in the trees | `ambience_rain` +0, `ambience_rain_in_trees` -3, `ambience_storm_wind` -5 |
| 1400 | 46.67 | P8 both hills wide, night storm: wind high, rain | `ambience_rain` +0, `ambience_storm_wind` -1 |
| 1625 | 54.17 | P7 wire foot macro, night: rain on mud close | `ambience_rain_in_trees` +0, `ambience_rain` -6, `ambience_storm_wind` -8 |
| 1747 | 58.23 | P4 marble tower, night storm | `ambience_rain` +0, `ambience_storm_wind` -2 |
| 1840 | 61.33 | P2 square at night, the storm passing: rain thinning | `ambience_rain` +0, `ambience_storm_wind` -3 |
| 1909 | 63.63 | P9 church yard, rose dawn: dawn birds, the hen house, drips | `ambience_morning_birds` +0, `ambience_hen_house` -4, `ambience_forest_birds` -6 |
| 2070 | 69.00 | P9b the fly up the tower wall and wire (film f2070 = 69.0 s to the loop): storm wall bed and a low wind that RISE with the camera | `ambience_storm_wind` +0, `ambience_rain` -12 |

## One-shots (120)
| # | frame | t (s) | event | pan | what and why |
|---|---|---|---|---|---|
| 1 | 0 | 0.00 | `whip_whoosh` | +0.1 | row 1, on "nailed": the hammer swings down (frame 0 is mid-swing; the swing starts in the loop hold) |
| 2 | 5 | 0.17 | `hammer_on_anvil` | +0.1 | row 1, on "nailed": HAMMER HIT on the iron bracket, on "nailed" |
| 3 | 6 | 0.20 | `electric_spark_short` | +0.1 | row 1, on "nailed": the one cold spark jumps off the hit |
| 4 | 20 | 0.67 | `light_hammer_tap_on_metal` | +0.1 | row 1, on "iron": second, lighter hammer tap seats the bracket |
| 5 | 30 | 1.00 | `metal_ting_glint` | +0.0 | row 2, on "spear": SIGNATURE GLINT born: the cold point on the forged tip |
| 6 | 42 | 1.40 | `wood_plank_impact` | -0.6 | row 1, on "top": shutter 1 slams down the street below |
| 7 | 57 | 1.90 | `wood_plank_impact` | +0.4 | row 1, on "of": shutter 2 slams |
| 8 | 65 | 2.17 | `wooden_door_slam` | -0.2 | row 1, on "church": shutter 3 slams, further away |
| 9 | 71 | 2.37 | `wings_flutter` | +0.3 | row 3, on "tower": swallows scatter from the belfry |
| 10 | 79 | 2.63 | `bird_chirp` | -0.3 | row 3, on "tower": swallow call as they wheel off |
| 11 | 101 | 3.37 | `whip_whoosh` | -0.5 | row 4, on "terrified": a line of washing yanked in through a window |
| 12 | 118 | 3.93 | `wooden_door_slam` | +0.5 | row 4, on "of": a door pulled shut on a child |
| 13 | 131 | 4.37 | `distant_thunder_rumble` | +0.0 | row 4, on "lightning": far rumble after the pale flash inside the cloud |
| 14 | 154 | 5.13 | `hand_crank_wire` | +0.2 | row 5, on "ran": the wire runs off the coil |
| 15 | 173 | 5.77 | `metal_click` | +0.1 | row 5, on "wire": wire hooked into the bracket eye |
| 16 | 219 | 7.30 | `rope_slide` | +0.0 | row 6, on "down": he rides down the wall on the rope |
| 17 | 221 | 7.37 | `light_hammer_tap_on_metal` | +0.2 | row 6, on "down": STAPLE hammered, storey 1 |
| 18 | 232 | 7.73 | `light_hammer_tap_on_metal` | +0.1 | row 6, on "wall": staple, storey 2 |
| 19 | 241 | 8.03 | `light_hammer_tap_on_metal` | +0.0 | row 6, on "and": staple, storey 3 |
| 20 | 250 | 8.33 | `light_hammer_tap_on_metal` | -0.1 | row 6, on "into": staple, storey 4 |
| 21 | 259 | 8.63 | `mud_suction` | +0.0 | row 7, on "mud": WIRE PUSHED INTO THE MUD, on "mud" |
| 22 | 268 | 8.93 | `chicken_cluck` | +0.5 | row 7, on "mud": the white hen walks up and stares (set-up for row 31) |
| 23 | 268 | 8.93 | `mud_footstep` | +0.0 | row 7, on "mud": his foot stamps it in |
| 24 | 271 | 9.03 | `water_drip` | +0.3 | row 7, on "mud": the puddle shivers |
| 25 | 276 | 9.20 | `soft_footstep` | -0.3 | row 8, on "fat": the Priest trots down the nave |
| 26 | 285 | 9.50 | `soft_footstep` | -0.1 | row 8, on "priest": step |
| 27 | 286 | 9.53 | `torch_flame_whoosh` | +0.0 | row 8, on "priest": CANDLES: flames lean as he passes |
| 28 | 294 | 9.80 | `soft_footstep` | +0.1 | row 8, on "who": step |
| 29 | 308 | 10.27 | `torch_flame_whoosh` | +0.3 | row 8, on "the": a second row of candles leans |
| 30 | 332 | 11.07 | `xylophone_descending` | +0.0 | row 9, on "pale": the colour drains from his face like a glass emptying |
| 31 | 346 | 11.53 | `small_chain_rattle` | -0.1 | row 9, on "pale": both fists grab the rosary |
| 32 | 372 | 12.40 | `torch_flame_whoosh` | +0.2 | row 10, on "lightning": the candle he shields ducks |
| 33 | 430 | 14.33 | `rubber_band_twang` | +0.2 | row 11, on "wouldn't": the Mason tugs the wire: it twangs |
| 34 | 454 | 15.13 | `metal_ting_glint` | +0.0 | row 11, on "down": the spear far above answers with a tiny ring |
| 35 | 458 | 15.27 | `soft_footstep` | +0.3 | row 11, on "down": he walks out into the dusk |
| 36 | 468 | 15.60 | `deep_whoosh` | -0.2 | row 12, on "other": camera flies up the white tower |
| 37 | 550 | 18.33 | `chain_pulley` | +0.3 | row 13, on "white": the rope crane hauls the gold angel up |
| 38 | 584 | 19.47 | `metal_impact` | +0.0 | row 13, on "angel": THE ANGEL SEATS on the peak, on "angel" |
| 39 | 585 | 19.50 | `magic_twinkle` | +0.2 | row 13, on "angel": the angel flashes gold as it seats |
| 40 | 597 | 19.90 | `crowd_cheer_distant` | -0.2 | row 13, on "angel": the hill cheers, the Rival bows |
| 41 | 632 | 21.07 | `bell_tap` | +0.0 | row 14, on "bell": the Ringer TAPS the bell with a knuckle |
| 42 | 634 | 21.13 | `bell_hum` | +0.0 | row 14, on "bell": the HUM of the biggest bell |
| 43 | 653 | 21.77 | `short_whoosh` | +0.3 | row 14, on "land": the hum blows his cap off |
| 44 | 683 | 22.77 | `man_laugh` | -0.4 | row 15, on "laughed": THE MARKET LAUGHS: man by the stall |
| 45 | 686 | 22.87 | `hard_laugh` | +0.5 | row 15, on "laughed": a woman doubles over |
| 46 | 690 | 23.00 | `silly_laugh` | +0.1 | row 15, on "laughed": one more silly laugh on its own beat |
| 47 | 706 | 23.53 | `mouth_pop` | +0.0 | row 15, on "toothpick": the olive on its toothpick lines up with the far spear |
| 48 | 740 | 24.67 | `crowd_footsteps` | +0.3 | row 16, on "climbed": the whole market streams out up the white road |
| 49 | 767 | 25.57 | `ball_bounce` | -0.2 | row 16, on "hill": one dropped orange lands |
| 50 | 770 | 25.67 | `small_object_rolling` | -0.1 | row 16, on "hill": and rolls to the Mason's foot |
| 51 | 784 | 26.13 | `deep_whoosh` | +0.0 | row 17, on "storms": time pass: noon to spring |
| 52 | 801 | 26.70 | `distant_thunder_rumble` | -0.3 | row 17, on "came": THE STORMS CAME: far roll over the plain |
| 53 | 827 | 27.57 | `water_drip` | +0.3 | row 17, on "spring": drizzle begins on the fountain |
| 54 | 919 | 30.63 | `distant_thunder_rumble` | +0.2 | row 18, on "thunder": TEN seconds after the flash: a soft far rumble, everybody breathes out |
| 55 | 925 | 30.83 | `single_water_drop` | -0.3 | row 18, on "thunder": the puddles tremble |
| 56 | 947 | 31.57 | `church_bell_distant` | -0.3 | row 19, on "bell": THE GREAT BELL swings in the marble arches (far) |
| 57 | 983 | 32.77 | `church_bell_distant` | -0.3 | row 19, on "left": its second swing as the storm leaves |
| 58 | 985 | 32.83 | `magic_twinkle` | -0.2 | row 19, on "left": the sunbeam lands on the gold angel |
| 59 | 1016 | 33.87 | `soft_pat` | +0.2 | row 20, on "smiled": the Priest pats the Mason's shoulder |
| 60 | 1082 | 36.07 | `single_water_drop` | +0.0 | row 20, on "off": a cold drop on the spear tip |
| 61 | 1084 | 36.13 | `metal_ting_glint` | +0.0 | row 20, on "off": the drop glints: the signature light |
| 62 | 1117 | 37.23 | `thunder_clap` | +0.3 | row 21, on "five": FIVE seconds: a nearer, brighter thunder |
| 63 | 1163 | 38.77 | `thunder_crack` | +0.2 | row 22, on "split": THE BOLT SPLITS THE TREE, on "split" |
| 64 | 1163 | 38.77 | `tree_trunk_crack` | +0.2 | row 22, on "split": the trunk cracks down the middle |
| 65 | 1180 | 39.33 | `wood_crash` | +0.3 | row 22, on "two": the halves fall apart |
| 66 | 1182 | 39.40 | `small_fire_crackle` | +0.3 | row 22, on "two": the halves burn in the rain |
| 67 | 1198 | 39.93 | `thunder_clap` | -0.4 | row 23, on "bell": white flash through the arches |
| 68 | 1207 | 40.23 | `rope_grip_twist` | +0.0 | row 23, on "ringer": he hauls the rope with both fists |
| 69 | 1211 | 40.37 | `church_bell_ring` | +0.0 | row 23, on "rang": THE GIANT BELL swings |
| 70 | 1241 | 41.37 | `short_whoosh` | +0.0 | row 23, on "left": the bell swings back: his FEET LEAVE THE FLOOR |
| 71 | 1248 | 41.60 | `church_bell_ring` | +0.1 | row 23, on "left": the swing that lifts him |
| 72 | 1258 | 41.93 | `rope_grip_twist` | +0.0 | row 23, on "floor": the rope creaks as he hangs |
| 73 | 1298 | 43.27 | `distant_thunder_rumble` | -0.2 | row 24, on "night": the autumn night storm opens |
| 74 | 1325 | 44.17 | `thunder_crack` | -0.1 | row 24, on "one": ONE: flash and thunder almost together |
| 75 | 1328 | 44.27 | `wood_plank_impact` | -0.5 | row 24, on "one": every shutter bangs: 1 |
| 76 | 1332 | 44.40 | `wooden_door_slam` | +0.4 | row 24, on "one": shutter 2 |
| 77 | 1336 | 44.53 | `wood_plank_impact` | -0.2 | row 24, on "one": shutter 3 |
| 78 | 1342 | 44.73 | `wood_plank_impact` | +0.6 | row 24, on "one": shutter 4 |
| 79 | 1354 | 45.13 | `rope_slide` | +0.0 | row 25, on "dropped": he DROPS THE ROPE |
| 80 | 1384 | 46.13 | `cartoon_running_feet` | +0.2 | row 25, on "ran": and RUNS down the cypress road |
| 81 | 1388 | 46.27 | `heavy_splash` | +0.3 | row 25, on "ran": feet through the puddles |
| 82 | 1398 | 46.60 | `church_bell_distant` | -0.3 | row 25, on "ran": the loose rope: the bell tolls once by itself |
| 83 | 1420 | 47.33 | `electric_arc_buzz` | +0.0 | row 26, on "lightning": the slow bolt grows down, three trial branches, choosing |
| 84 | 1456 | 48.53 | `distant_thunder_rumble` | +0.3 | row 26, on "easiest": the cloud groans while it chooses |
| 85 | 1504 | 50.13 | `metal_ting_glint` | +0.0 | row 27, on "iron": the chain lights: spear tip |
| 86 | 1513 | 50.43 | `metal_ting_glint` | +0.0 | row 27, on "wire": bracket |
| 87 | 1523 | 50.77 | `metal_ting_glint` | +0.0 | row 27, on "was": wire down the wall |
| 88 | 1534 | 51.13 | `metal_ting_glint` | +0.0 | row 27, on "road": foot in the earth: the ROAD |
| 89 | 1561 | 52.03 | `low_boom` | +0.0 | row 28, on "bolt": the whole town shakes |
| 90 | 1561 | 52.03 | `metallic_riser` | +0.0 | row 28, on "bolt": the air tightens into the strike (peak on "bolt") |
| 91 | 1561 | 52.03 | `thunder_crack` | +0.0 | row 28, on "bolt": THE BOLT HITS THE SPEAR TIP |
| 92 | 1569 | 52.30 | `electric_arc_long` | +0.0 | row 28, on "ran": it RACES DOWN THE WIRE: crackle |
| 93 | 1578 | 52.60 | `welding_sparks` | +0.0 | row 28, on "down": staple by staple: hiss and spit |
| 94 | 1597 | 53.23 | `electric_arc` | +0.0 | row 29, on "past": PAST the windows: inside the candles do not flicker (crackle heard through the stone) |
| 95 | 1637 | 54.57 | `sizzle` | +0.0 | row 30, on "wet": into the WET EARTH: hiss |
| 96 | 1655 | 55.17 | `electric_spark_short` | +0.0 | row 31, on "blue": BLUE FLASH: the spark dives into the mud |
| 97 | 1686 | 56.20 | `steam_hiss` | +0.0 | row 31, on "puff": PUFF OF STEAM pops from the puddle |
| 98 | 1687 | 56.23 | `blow_out_breath` | +0.0 | row 31, on "puff": the steam ball |
| 99 | 1720 | 57.33 | `chicken_wing_flap` | +0.4 | row 31, on "angry": the hen's feathers blow out into a ball |
| 100 | 1742 | 58.07 | `bird_squawk` | +0.4 | row 31, on "chicken": ONE ANGRY HEN SQUAWK (in the gap after "chicken") |
| 101 | 1760 | 58.67 | `electric_arc_sliding` | -0.2 | row 32, on "found": the second bolt's fingers slide over the smooth marble |
| 102 | 1802 | 60.07 | `smash` | +0.0 | row 33, on "smashed": the angel jumps off its peak |
| 103 | 1802 | 60.07 | `thunder_crack` | +0.0 | row 33, on "smashed": IT SMASHES the gold angel |
| 104 | 1804 | 60.13 | `metal_debris_crash` | +0.2 | row 33, on "smashed": gold scraps clatter |
| 105 | 1805 | 60.17 | `welding_sparks` | -0.2 | row 33, on "smashed": shower of sparks |
| 106 | 1819 | 60.63 | `spring_boing` | +0.1 | row 33, on "gold": the trumpet bends like a noodle |
| 107 | 1828 | 60.93 | `ice_crack` | +0.0 | row 33, on "angel": a black crack runs down the marble |
| 108 | 1848 | 61.60 | `metal_ting_glint` | +0.5 | row 34, on "perfect": one cold spark on the hero spear, near hill |
| 109 | 1869 | 62.30 | `big_fire_roar` | -0.4 | row 34, on "burned": THE PERFECT TOWER BURNS like a candle, far hill |
| 110 | 1907 | 63.57 | `whip_whoosh` | +0.1 | row 34, on "candle": the Rival's hat slides off |
| 111 | 1944 | 64.80 | `metal_clank` | +0.2 | row 35, on "ordered": the Priest's armful of small iron spears clanks |
| 112 | 1970 | 65.67 | `metal_ting_glint` | -0.5 | row 35, on "every": house spear catches the dawn |
| 113 | 1981 | 66.03 | `metal_ting_glint` | -0.2 | row 35, on "roof": barn spear |
| 114 | 1990 | 66.33 | `metal_ting_glint` | +0.2 | row 35, on "he": well-roof spear |
| 115 | 1998 | 66.60 | `metal_ting_glint` | +0.5 | row 35, on "owned": dovecote spear |
| 116 | 2036 | 67.87 | `hammer_on_wood` | +0.0 | row 36, on "coop": HAMMER TAP on the chicken coop spear, on "coop" |
| 117 | 2037 | 67.90 | `light_hammer_tap_on_metal` | +0.0 | row 36, on "coop": iron answers under the hammer |
| 118 | 2052 | 68.40 | `chicken_cluck` | +0.4 | row 36, on "coop": HOLD ACCENT 68.4 s: the hen beside him, one tiny cluck on his smug look to camera |
| 119 | 2108 | 70.27 | `metal_ting_glint` | +0.0 | row 36, on "coop": v3: the camera LANDS on the big spear tip (f2108): one soft metallic ting on the spear |
| 120 | 2112 | 70.40 | `distant_thunder_rumble` | +0.0 | row 36, on "coop": v3: low far thunder roll from f2112, carried across the loop into frame 0 |
