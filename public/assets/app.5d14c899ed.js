/* Icons: one line set for the whole app (Lucide, ISC licence, 24px grid, 2px stroke). ic(name, size) returns the SVG. */
const LUCIDE = {"dices":"<rect width=\"12\" height=\"12\" x=\"2\" y=\"10\" rx=\"2\" ry=\"2\"/><path d=\"m17.92 14 3.5-3.5a2.24 2.24 0 0 0 0-3l-5-4.92a2.24 2.24 0 0 0-3 0L10 6\"/><path d=\"M6 18h.01\"/><path d=\"M10 14h.01\"/><path d=\"M15 6h.01\"/><path d=\"M18 9h.01\"/>","images":"<path d=\"m22 11-1.296-1.296a2.4 2.4 0 0 0-3.408 0L11 16\"/><path d=\"M4 8a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2\"/><circle cx=\"13\" cy=\"7\" r=\"1\" fill=\"currentColor\"/><rect x=\"8\" y=\"2\" width=\"14\" height=\"14\" rx=\"2\"/>","arrow-up":"<path d=\"m5 12 7-7 7 7\"/><path d=\"M12 19V5\"/>","arrow-down":"<path d=\"M12 5v14\"/><path d=\"m19 12-7 7-7-7\"/>","house":"<path d=\"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8\"/><path d=\"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z\"/>","trophy":"<path d=\"M10 14.66V17a1 1 0 0 1-1 1 2 2 0 0 0-2 2v2\"/><path d=\"M14 14.66V17a1 1 0 0 0 1 1 2 2 0 0 1 2 2v2\"/><path d=\"M17.916 10H19.5A2.5 2.5 0 0 0 22 7.5V5a1 1 0 0 0-1-1h-3\"/><path d=\"M4 22h16\"/><path d=\"M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z\"/><path d=\"M6.084 10H4.5A2.5 2.5 0 0 1 2 7.5V5a1 1 0 0 1 1-1h3\"/>","users":"<path d=\"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2\"/><path d=\"M16 3.128a4 4 0 0 1 0 7.744\"/><path d=\"M22 21v-2a4 4 0 0 0-3-3.87\"/><circle cx=\"9\" cy=\"7\" r=\"4\"/>","user":"<path d=\"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2\"/><circle cx=\"12\" cy=\"7\" r=\"4\"/>","user-round":"<circle cx=\"12\" cy=\"8\" r=\"5\"/><path d=\"M20 21a8 8 0 0 0-16 0\"/>","users-round":"<path d=\"M18 21a8 8 0 0 0-16 0\"/><circle cx=\"10\" cy=\"8\" r=\"5\"/><path d=\"M22 20c0-3.37-2-6.5-4-8a5 5 0 0 0-.45-8.3\"/>","chart-column":"<path d=\"M3 3v16a2 2 0 0 0 2 2h16\"/><path d=\"M18 17V9\"/><path d=\"M13 17V5\"/><path d=\"M8 17v-3\"/>","award":"<path d=\"m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526\"/><circle cx=\"12\" cy=\"8\" r=\"6\"/>","swords":"<path d=\"m13 19 6-6\"/><path d=\"M14.5 17.5 3.586 6.586A2 2 0 0 1 3 5.172V3h2.172a2 2 0 0 1 1.414.586L17.5 14.5\"/><path d=\"m14.828 6.172 2.586-2.586A2 2 0 0 1 18.828 3H21v2.172a2 2 0 0 1-.586 1.414l-2.586 2.586\"/><path d=\"m16 16 4 4\"/><path d=\"m19 21 2-2\"/><path d=\"m5 14 4 4\"/><path d=\"m5 21-2-2\"/><path d=\"M7.5 16.5 4 20\"/>","calendar":"<path d=\"M8 2v3\"/><path d=\"M16 2v3\"/><rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"2\"/><path d=\"M3 9h18\"/>","calendar-days":"<path d=\"M8 2v3\"/><path d=\"M16 2v3\"/><rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"2\"/><path d=\"M3 9h18\"/><path d=\"M8 13h.01\"/><path d=\"M12 13h.01\"/><path d=\"M16 13h.01\"/><path d=\"M8 17h.01\"/><path d=\"M12 17h.01\"/><path d=\"M16 17h.01\"/>","clock":"<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M12 6v6l4 2\"/>","alarm-clock":"<circle cx=\"12\" cy=\"13\" r=\"8\"/><path d=\"M12 9v4l2 2\"/><path d=\"M5 3 2 6\"/><path d=\"m22 6-3-3\"/><path d=\"M6.38 18.7 4 21\"/><path d=\"M17.64 18.67 20 21\"/>","check":"<path d=\"M20 6 9 17l-5-5\"/>","circle-check":"<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"m16 9-5.5 5.5L8 12\"/>","circle-x":"<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"m15 9-6 6\"/><path d=\"m9 9 6 6\"/>","x":"<path d=\"M18 6 6 18\"/><path d=\"m6 6 12 12\"/>","plus":"<path d=\"M5 12h14\"/><path d=\"M12 5v14\"/>","minus":"<path d=\"M5 12h14\"/>","arrow-left":"<path d=\"m12 19-7-7 7-7\"/><path d=\"M19 12H5\"/>","arrow-right":"<path d=\"M5 12h14\"/><path d=\"m12 5 7 7-7 7\"/>","chevron-right":"<path d=\"m9 18 6-6-6-6\"/>","chevron-down":"<path d=\"m6 9 6 6 6-6\"/>","chevron-left":"<path d=\"m15 18-6-6 6-6\"/>","search":"<path d=\"m21 21-4.34-4.34\"/><circle cx=\"11\" cy=\"11\" r=\"8\"/>","download":"<path d=\"M12 15V3\"/><path d=\"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\"/><path d=\"m7 10 5 5 5-5\"/>","upload":"<path d=\"M12 3v12\"/><path d=\"m17 8-5-5-5 5\"/><path d=\"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\"/>","pencil":"<path d=\"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z\"/><path d=\"m15 5 4 4\"/>","image":"<rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\" ry=\"2\"/><circle cx=\"9\" cy=\"9\" r=\"2\"/><path d=\"m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21\"/>","phone":"<path d=\"M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384\"/>","send":"<path d=\"M10.03 15.76a3 3 0 0 0-1.8-1.8l-5.71-2.08a1 1 0 0 1 .1-1.8l17-7a1 1 0 0 1 1.3 1.3l-7 17a1 1 0 0 1-1.86-.04z\"/><path d=\"M20.7 3.3 9.34 14.66\"/>","message-circle":"<path d=\"M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719\"/>","shield-check":"<path d=\"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z\"/><path d=\"m9 12 2 2 4-4\"/>","bell":"<path d=\"M10.268 21a2 2 0 0 0 3.464 0\"/><path d=\"M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326\"/>","menu":"<path d=\"M4 5h16\"/><path d=\"M4 12h16\"/><path d=\"M4 19h16\"/>","log-out":"<path d=\"m16 17 5-5-5-5\"/><path d=\"M21 12H9\"/><path d=\"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4\"/>","log-in":"<path d=\"m10 17 5-5-5-5\"/><path d=\"M15 12H3\"/><path d=\"M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4\"/>","settings":"<path d=\"M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/>","crown":"<path d=\"M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z\"/><path d=\"M5 21h14\"/>","medal":"<path d=\"M7.21 15 2.66 7.14a2 2 0 0 1 .13-2.2L4.4 2.8A2 2 0 0 1 6 2h12a2 2 0 0 1 1.6.8l1.6 2.14a2 2 0 0 1 .14 2.2L16.79 15\"/><path d=\"M11 12 5.12 2.2\"/><path d=\"m13 12 5.88-9.8\"/><path d=\"M8 7h8\"/><circle cx=\"12\" cy=\"17\" r=\"5\"/><path d=\"M12 18v-2h-.5\"/>","star":"<path d=\"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z\"/>","gift":"<path d=\"M12 7v14\"/><path d=\"M20 11v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8\"/><path d=\"M7.5 7a1 1 0 0 1 0-5A4.8 8 0 0 1 12 7a4.8 8 0 0 1 4.5-5 1 1 0 0 1 0 5\"/><rect x=\"3\" y=\"7\" width=\"18\" height=\"4\" rx=\"1\"/>","coins":"<path d=\"M13.744 17.736a6 6 0 1 1-7.48-7.48\"/><path d=\"M15 6h1v4\"/><path d=\"m6.134 14.768.866-.5 2 3.464\"/><circle cx=\"16\" cy=\"8\" r=\"6\"/>","gem":"<path d=\"M10.5 3 8 9l4 13 4-13-2.5-6\"/><path d=\"M17 3a2 2 0 0 1 1.6.8l3 4a2 2 0 0 1 .013 2.382l-7.99 10.986a2 2 0 0 1-3.247 0l-7.99-10.986A2 2 0 0 1 2.4 7.8l2.998-3.997A2 2 0 0 1 7 3z\"/><path d=\"M2 9h20\"/>","target":"<circle cx=\"12\" cy=\"12\" r=\"10\"/><circle cx=\"12\" cy=\"12\" r=\"6\"/><circle cx=\"12\" cy=\"12\" r=\"2\"/>","flag":"<path d=\"M4 22V4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10a1 1 0 0 1-.4.8A6 6 0 0 1 16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528\"/>","goal":"<path d=\"M12 13V2l8 4-8 4\"/><path d=\"M20.561 10.222a9 9 0 1 1-12.55-5.29\"/><path d=\"M8.002 9.997a5 5 0 1 0 8.9 2.02\"/>","circle-dot":"<circle cx=\"12\" cy=\"12\" r=\"1\"/><circle cx=\"12\" cy=\"12\" r=\"10\"/>","refresh-cw":"<path d=\"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8\"/><path d=\"M21 3v5h-5\"/><path d=\"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16\"/><path d=\"M8 16H3v5\"/>","external-link":"<path d=\"M15 3h6v6\"/><path d=\"M10 14 21 3\"/><path d=\"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6\"/>","copy":"<rect width=\"14\" height=\"14\" x=\"8\" y=\"8\" rx=\"2\" ry=\"2\"/><path d=\"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2\"/>","link":"<path d=\"m11 6 1.5-1.5a5 5 0 0 1 8.415 3.51A5 5 0 0 1 19.5 11.5L18 13\"/><path d=\"m13 18-1.5 1.5a5 5 0 0 1-8.415-3.51A5 5 0 0 1 4.5 12.5L6 11\"/><path d=\"m9 15 6-6\"/>","info":"<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M12 16v-4\"/><path d=\"M12 8h.01\"/>","lock":"<rect width=\"18\" height=\"11\" x=\"3\" y=\"11\" rx=\"2\" ry=\"2\"/><path d=\"M7 11V7a5 5 0 0 1 10 0v4\"/>","lock-open":"<rect width=\"18\" height=\"11\" x=\"3\" y=\"11\" rx=\"2\" ry=\"2\"/><path d=\"M7 11V7a5 5 0 0 1 9.9-1\"/>","share-2":"<circle cx=\"18\" cy=\"5\" r=\"3\"/><circle cx=\"6\" cy=\"12\" r=\"3\"/><circle cx=\"18\" cy=\"19\" r=\"3\"/><line x1=\"8.59\" x2=\"15.42\" y1=\"13.51\" y2=\"17.49\"/><line x1=\"15.41\" x2=\"8.59\" y1=\"6.51\" y2=\"10.49\"/>","list":"<path d=\"M3 5h.01\"/><path d=\"M3 12h.01\"/><path d=\"M3 19h.01\"/><path d=\"M8 5h13\"/><path d=\"M8 12h13\"/><path d=\"M8 19h13\"/>","layout-grid":"<rect width=\"7\" height=\"7\" x=\"3\" y=\"3\" rx=\"1\"/><rect width=\"7\" height=\"7\" x=\"14\" y=\"3\" rx=\"1\"/><rect width=\"7\" height=\"7\" x=\"14\" y=\"14\" rx=\"1\"/><rect width=\"7\" height=\"7\" x=\"3\" y=\"14\" rx=\"1\"/>","palette":"<path d=\"M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z\"/><circle cx=\"13.5\" cy=\"6.5\" r=\".5\" fill=\"currentColor\"/><circle cx=\"17.5\" cy=\"10.5\" r=\".5\" fill=\"currentColor\"/><circle cx=\"6.5\" cy=\"12.5\" r=\".5\" fill=\"currentColor\"/><circle cx=\"8.5\" cy=\"7.5\" r=\".5\" fill=\"currentColor\"/>","database":"<ellipse cx=\"12\" cy=\"5\" rx=\"9\" ry=\"3\"/><path d=\"M3 5v14a9 3 0 0 0 18 0V5\"/><path d=\"M3 12a9 3 0 0 0 18 0\"/>","user-plus":"<path d=\"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2\"/><circle cx=\"9\" cy=\"7\" r=\"4\"/><line x1=\"19\" x2=\"19\" y1=\"8\" y2=\"14\"/><line x1=\"22\" x2=\"16\" y1=\"11\" y2=\"11\"/>","user-check":"<path d=\"m16 11 2 2 4-4\"/><path d=\"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2\"/><circle cx=\"9\" cy=\"7\" r=\"4\"/>","arrow-left-right":"<path d=\"M8 3 4 7l4 4\"/><path d=\"M4 7h16\"/><path d=\"m16 21 4-4-4-4\"/><path d=\"M20 17H4\"/>","trending-up":"<path d=\"M16 7h6v6\"/><path d=\"m22 7-8.5 8.5-5-5L2 17\"/>","trending-down":"<path d=\"M16 17h6v-6\"/><path d=\"m22 17-8.5-8.5-5 5L2 7\"/>","map-pin":"<path d=\"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0\"/><circle cx=\"12\" cy=\"10\" r=\"3\"/>","megaphone":"<path d=\"M11 6a13 13 0 0 0 8.4-2.8A1 1 0 0 1 21 4v12a1 1 0 0 1-1.6.8A13 13 0 0 0 11 14H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z\"/><path d=\"M6 14a12 12 0 0 0 2.4 7.2 2 2 0 0 0 3.2-2.4A8 8 0 0 1 10 14\"/><path d=\"M8 6v8\"/>","zap":"<path d=\"M15.914 4a1.5 1.5 0 0 0-2.474-1.561l-9 9A1.5 1.5 0 0 0 5.5 14h4.002a.5.5 0 0 1 .471.666L8.086 20a1.5 1.5 0 0 0 2.475 1.56l9-9A1.5 1.5 0 0 0 18.5 10h-3.997a.5.5 0 0 1-.472-.667z\"/>","hash":"<line x1=\"4\" x2=\"20\" y1=\"9\" y2=\"9\"/><line x1=\"4\" x2=\"20\" y1=\"15\" y2=\"15\"/><line x1=\"10\" x2=\"8\" y1=\"3\" y2=\"21\"/><line x1=\"16\" x2=\"14\" y1=\"3\" y2=\"21\"/>","percent":"<line x1=\"19\" x2=\"5\" y1=\"5\" y2=\"19\"/><circle cx=\"6.5\" cy=\"6.5\" r=\"2.5\"/><circle cx=\"17.5\" cy=\"17.5\" r=\"2.5\"/>","timer":"<line x1=\"10\" x2=\"14\" y1=\"2\" y2=\"2\"/><line x1=\"12\" x2=\"15\" y1=\"14\" y2=\"11\"/><circle cx=\"12\" cy=\"14\" r=\"8\"/>","play":"<path d=\"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z\"/>","circle-play":"<path d=\"M9 9.003a1 1 0 0 1 1.517-.859l4.997 2.997a1 1 0 0 1 0 1.718l-4.997 2.997A1 1 0 0 1 9 14.996z\"/><circle cx=\"12\" cy=\"12\" r=\"10\"/>","layers":"<path d=\"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z\"/><path d=\"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12\"/><path d=\"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17\"/>","gamepad-2":"<line x1=\"6\" x2=\"10\" y1=\"11\" y2=\"11\"/><line x1=\"8\" x2=\"8\" y1=\"9\" y2=\"13\"/><line x1=\"15\" x2=\"15.01\" y1=\"12\" y2=\"12\"/><line x1=\"18\" x2=\"18.01\" y1=\"10\" y2=\"10\"/><path d=\"M17.32 5H6.68a4 4 0 0 0-3.978 3.59l-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258q-.01-.075-.017-.151A4 4 0 0 0 17.32 5\"/>","shield":"<path d=\"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z\"/>","sparkles":"<path d=\"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z\"/><path d=\"M20 2v4\"/><path d=\"M22 4h-4\"/><circle cx=\"4\" cy=\"20\" r=\"2\"/>","flame":"<path d=\"M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4\"/>","chart-no-axes-column":"<path d=\"M5 21v-6\"/><path d=\"M12 21V3\"/><path d=\"M19 21V9\"/>","list-ordered":"<path d=\"M11 5h10\"/><path d=\"M11 12h10\"/><path d=\"M11 19h10\"/><path d=\"M4 4h1v5\"/><path d=\"M4 9h2\"/><path d=\"M6.5 20H3.4c0-1 2.6-1.925 2.6-3.5a1.5 1.5 0 0 0-2.6-1.02\"/>","table-2":"<path d=\"M3 9h18\"/><path d=\"M9 3v18\"/><rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"2\"/>","mail":"<path d=\"m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7\"/><rect x=\"2\" y=\"4\" width=\"20\" height=\"16\" rx=\"2\"/>","globe":"<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20\"/><path d=\"M2 12h20\"/>","smartphone":"<rect x=\"6\" y=\"2\" width=\"12\" height=\"20\" rx=\"2\" ry=\"2\"/><path d=\"M12 18h.01\"/>","party-popper":"<path d=\"M10 2.015a3 3 0 0 1 .836 3.216\"/><path d=\"M14.53 8.849c0-.798.37-1.596 1.755-1.596 1.126 0 1.855-.515 1.855-1.684C18.153 2.948 20.6 2 22 2\"/><path d=\"M15 2h.01\"/><path d=\"M21 16h.01\"/><path d=\"M22 11.764a3 3 0 0 0-4.246.247\"/><path d=\"M22 7h.01\"/><path d=\"M3.828 15.828 8.13 20.13\"/><path d=\"m5.46 11.462 7.001 7\"/><path d=\"M6 3h.01\"/><path d=\"M6.591 8.465a1 1 0 0 1 1.585-.249l7.595 7.454a1 1 0 0 1-.341 1.646l-12.134 4.68A1 1 0 0 1 2 20.713L6.54 8.579z\"/>","handshake":"<path d=\"m11 17 2 2a1 1 0 1 0 3-3\"/><path d=\"m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4\"/><path d=\"m21 3 1 11h-2\"/><path d=\"M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3\"/><path d=\"M3 4h8\"/>","scale":"<path d=\"M12 3v18\"/><path d=\"m19 8 3 8a5 5 0 0 1-6 0zV7\"/><path d=\"M3 7h1a17 17 0 0 0 8-2 17 17 0 0 0 8 2h1\"/><path d=\"m5 8 3 8a5 5 0 0 1-6 0zV7\"/><path d=\"M7 21h10\"/>","hourglass":"<path d=\"M5 22h14\"/><path d=\"M5 2h14\"/><path d=\"M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22\"/><path d=\"M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2\"/>","ellipsis":"<circle cx=\"12\" cy=\"12\" r=\"1\"/><circle cx=\"19\" cy=\"12\" r=\"1\"/><circle cx=\"5\" cy=\"12\" r=\"1\"/>","ellipsis-vertical":"<circle cx=\"12\" cy=\"12\" r=\"1\"/><circle cx=\"12\" cy=\"5\" r=\"1\"/><circle cx=\"12\" cy=\"19\" r=\"1\"/>","eye":"<path d=\"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/>","eye-off":"<path d=\"M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.8 10.8 0 0 1-1.444 2.49\"/><path d=\"M14.084 14.158a3 3 0 0 1-4.242-4.242\"/><path d=\"M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143\"/><path d=\"m2 2 20 20\"/>","camera":"<path d=\"M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z\"/><circle cx=\"12\" cy=\"13\" r=\"3\"/>","crop":"<path d=\"M6 2v14a2 2 0 0 0 2 2h14\"/><path d=\"M18 22V8a2 2 0 0 0-2-2H2\"/>","rotate-ccw":"<path d=\"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8\"/><path d=\"M3 3v5h5\"/>","save":"<path d=\"M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z\"/><path d=\"M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7\"/><path d=\"M7 3v4a1 1 0 0 0 1 1h7\"/>","file-down":"<path d=\"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z\"/><path d=\"M14 2v5a1 1 0 0 0 1 1h5\"/><path d=\"M12 18v-6\"/><path d=\"m9 15 3 3 3-3\"/>","file-up":"<path d=\"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z\"/><path d=\"M14 2v5a1 1 0 0 0 1 1h5\"/><path d=\"M12 12v6\"/><path d=\"m15 15-3-3-3 3\"/>","badge-check":"<path d=\"M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76\"/><path d=\"m16 9-5.5 5.5L8 12\"/>","id-card":"<path d=\"M13 19a4 4 0 0 0-8 0\"/><path d=\"M16 10h2\"/><path d=\"M16 14h2\"/><circle cx=\"9\" cy=\"12\" r=\"3\"/><rect x=\"2\" y=\"5\" width=\"20\" height=\"14\" rx=\"2\"/>","sliders-horizontal":"<path d=\"M10 5H3\"/><path d=\"M12 19H3\"/><path d=\"M14 3v4\"/><path d=\"M16 17v4\"/><path d=\"M21 12h-9\"/><path d=\"M21 19h-5\"/><path d=\"M21 5h-7\"/><path d=\"M8 10v4\"/><path d=\"M8 12H3\"/>","square-pen":"<path d=\"M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7\"/><path d=\"M18.375 2.625a1 1 0 0 1 3 3l-9.013 9.014a2 2 0 0 1-.853.505l-2.873.84a.5.5 0 0 1-.62-.62l.84-2.873a2 2 0 0 1 .506-.852z\"/>","calendar-clock":"<path d=\"M16 2v3\"/><path d=\"M17 15.5v1.7l1 .625\"/><path d=\"M21 8.936V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3.935\"/><path d=\"M3 9h9.873\"/><path d=\"M8 2v3\"/><circle cx=\"17\" cy=\"17\" r=\"5\"/>","calendar-check":"<path d=\"M8 2v3\"/><path d=\"M16 2v3\"/><rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"2\"/><path d=\"M3 9h18\"/><path d=\"m9 15 2 2 4-4\"/>","ticket":"<path d=\"M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z\"/><path d=\"M13 5v2\"/><path d=\"M13 17v2\"/><path d=\"M13 11v2\"/>","clipboard-list":"<rect width=\"8\" height=\"4\" x=\"8\" y=\"2\" rx=\"1\" ry=\"1\"/><path d=\"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2\"/><path d=\"M12 11h4\"/><path d=\"M12 16h4\"/><path d=\"M8 11h.01\"/><path d=\"M8 16h.01\"/>","list-checks":"<path d=\"M13 5h8\"/><path d=\"M13 12h8\"/><path d=\"M13 19h8\"/><path d=\"m3 17 2 2 4-4\"/><path d=\"m3 7 2 2 4-4\"/>","grid-2x2":"<path d=\"M12 3v18\"/><path d=\"M3 12h18\"/><rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"2\"/>","pause":"<rect x=\"14\" y=\"3\" width=\"5\" height=\"18\" rx=\"1\"/><rect x=\"5\" y=\"3\" width=\"5\" height=\"18\" rx=\"1\"/>","circle-pause":"<circle cx=\"12\" cy=\"12\" r=\"10\"/><line x1=\"10\" x2=\"10\" y1=\"15\" y2=\"9\"/><line x1=\"14\" x2=\"14\" y1=\"15\" y2=\"9\"/>","qr-code":"<rect width=\"5\" height=\"5\" x=\"3\" y=\"3\" rx=\"1\"/><rect width=\"5\" height=\"5\" x=\"16\" y=\"3\" rx=\"1\"/><rect width=\"5\" height=\"5\" x=\"3\" y=\"16\" rx=\"1\"/><path d=\"M21 16h-3a2 2 0 0 0-2 2v3\"/><path d=\"M21 21v.01\"/><path d=\"M12 7v3a2 2 0 0 1-2 2H7\"/><path d=\"M3 12h.01\"/><path d=\"M12 3h.01\"/><path d=\"M12 16v.01\"/><path d=\"M16 12h1\"/><path d=\"M21 12v.01\"/><path d=\"M12 21v-1\"/>","bot":"<path d=\"M12 8V4H8\"/><rect width=\"16\" height=\"12\" x=\"4\" y=\"8\" rx=\"2\"/><path d=\"M2 14h2\"/><path d=\"M20 14h2\"/><path d=\"M15 13v2\"/><path d=\"M9 13v2\"/>","trash-2":"<path d=\"M10 11v6\"/><path d=\"M14 11v6\"/><path d=\"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6\"/><path d=\"M3 6h18\"/><path d=\"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2\"/>","triangle-alert":"<path d=\"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3\"/><path d=\"M12 9v4\"/><path d=\"M12 17h.01\"/>","circle-help":"<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5\"/><path d=\"M12 17h.01\"/>","filter":"<path d=\"M10 20a1 1 0 0 0 .553.895l2 1A1 1 0 0 0 14 21v-7a2 2 0 0 1 .517-1.341L21.74 4.67A1 1 0 0 0 21 3H3a1 1 0 0 0-.742 1.67l7.225 7.989A2 2 0 0 1 10 14z\"/>","history":"<path d=\"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8\"/><path d=\"M3 3v5h5\"/><path d=\"M12 7v5l4 2\"/>","circle-alert":"<circle cx=\"12\" cy=\"12\" r=\"10\"/><line x1=\"12\" x2=\"12\" y1=\"8\" y2=\"12\"/><line x1=\"12\" x2=\"12.01\" y1=\"16\" y2=\"16\"/>","sun":"<circle cx=\"12\" cy=\"12\" r=\"4\"/><path d=\"M12 2v2\"/><path d=\"M12 20v2\"/><path d=\"m4.93 4.93 1.41 1.41\"/><path d=\"m17.66 17.66 1.41 1.41\"/><path d=\"M2 12h2\"/><path d=\"M20 12h2\"/><path d=\"m6.34 17.66-1.41 1.41\"/><path d=\"m19.07 4.93-1.41 1.41\"/>","moon":"<path d=\"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401\"/>","monitor-smartphone":"<path d=\"M10 14v4\"/><path d=\"M18 5a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h7\"/><path d=\"M7 18h4\"/><rect x=\"15\" y=\"9\" width=\"7\" height=\"12\" rx=\"2\"/>","circle-user":"<circle cx=\"12\" cy=\"12\" r=\"10\"/><circle cx=\"12\" cy=\"10\" r=\"3\"/><path d=\"M7 20.662V19a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v1.662\"/>","user-round-search":"<circle cx=\"10\" cy=\"8\" r=\"5\"/><path d=\"M2 21a8 8 0 0 1 10.434-7.62\"/><circle cx=\"18\" cy=\"18\" r=\"3\"/><path d=\"m22 22-1.9-1.9\"/>","chart-bar":"<path d=\"M3 3v16a2 2 0 0 0 2 2h16\"/><path d=\"M7 16h8\"/><path d=\"M7 11h12\"/><path d=\"M7 6h3\"/>","arrow-up-right":"<path d=\"M7 7h10v10\"/><path d=\"M7 17 17 7\"/>","badge-info":"<path d=\"M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76\"/><line x1=\"12\" x2=\"12\" y1=\"16\" y2=\"12\"/><line x1=\"12\" x2=\"12.01\" y1=\"8\" y2=\"8\"/>","calendar-range":"<rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"2\"/><path d=\"M16 2v3\"/><path d=\"M3 9h18\"/><path d=\"M8 2v3\"/><path d=\"M17 13h-6\"/><path d=\"M13 17H7\"/><path d=\"M7 13h.01\"/><path d=\"M17 17h.01\"/>"};
function ic(name, size=20, cls=''){
  const d = LUCIDE[name] || LUCIDE['circle-help'];
  return `<svg class="ic${cls?' '+cls:''}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
}

/* =========================
   SUPABASE BACKEND
   A small adapter with the same shape the app already uses:
   db.collection(path).onSnapshot(cb, err) and db.doc(path).set(data) / .delete().
   Public data lives in "docs"; phone numbers in "private_docs" (organisers only).
   ========================= */
const SUPABASE_URL = 'https://pdgkxbkxpzinlbyedvco.supabase.co';
const SUPABASE_KEY = 'sb_publishable_VmXfs5971PXNgwnRu4yp6g_rwXlriC-';
const VAPID_PUBLIC = 'BHY6YiUTlYM17L_WvFhp5ZFYR4nE9EOS76Zp6n_jxoah1c8Si-seaHLwAfxUOZbS3tkPM3tWiqT8gKpBvWpdB40';

function sbPath(path){
  const s = String(path).split('/');
  if(s[0]==='data' && s[1]==='private') return {table:'private_docs', coll:s[2], id:s[3]};
  return {table:'docs', coll:s[0], id:s[1]};
}
function sbError(error){
  const e = new Error(error?.message || 'error');
  const code = String(error?.code || '');
  e.code = code==='42501' || /row-level security|permission/i.test(error?.message||'') ? 'invalid_argument'
    : /fetch|network|timeout|Failed/i.test(error?.message||'') || code==='' ? 'unavailable'
    : code==='54000' || /too large|payload/i.test(error?.message||'') ? 'quota_exceeded' : 'error';
  return e;
}

function makeSupabaseDb(sb){
  const watchers = {docs:new Map(), private_docs:new Map()}; // coll -> {rows:Map, cbs:[]}
  const channels = {};
  function emit(table, coll){
    const w = watchers[table].get(coll); if(!w) return;
    const docs = [...w.rows.entries()].map(([id, data])=>({id, exists:true, data:()=>data}));
    w.cbs.forEach(c=>{ try{ c.cb({docs, size:docs.length, empty:!docs.length}) }catch(e){ console.error(e) } });
  }
  /* Loads a whole collection; on a bad connection it keeps retrying quietly (3s, 6s, 12s … up to a minute). */
  async function loadAll(table, coll, attempt=0){
    const w = watchers[table].get(coll); if(!w) return;
    clearTimeout(w.retry);
    const rows = new Map();
    for(let from=0;;from+=1000){
      let res;
      try{ res = await sb.from(table).select('id,data').eq('coll', coll).order('id').range(from, from+999) }catch(e){ res = {error:{message:String(e && e.message || 'Failed to fetch')}} }
      const {data, error} = res;
      if(error){
        if(attempt===0) w.cbs.forEach(c=>c.err && c.err(sbError(error)));
        w.retry = setTimeout(()=>loadAll(table, coll, attempt+1), Math.min(60000, 3000*2**attempt));
        return;
      }
      data.forEach(r=>rows.set(r.id, r.data));
      if(data.length<1000) break;
    }
    w.rows = rows; w.loaded = true; emit(table, coll);
  }
  async function loadOne(table, coll, id){
    const w = watchers[table].get(coll); if(!w) return;
    const {data, error} = await sb.from(table).select('id,data').eq('coll', coll).eq('id', id).maybeSingle();
    if(error) return;
    if(data) w.rows.set(id, data.data); else w.rows.delete(id);
    emit(table, coll);
  }
  function ensureChannel(table){
    if(channels[table]) return;
    let wasDown = false;
    channels[table] = sb.channel('rt-'+table)
      .on('postgres_changes', {event:'*', schema:'public', table}, p=>{
        const rec = p.eventType==='DELETE' ? p.old : p.new;
        if(!rec || !rec.coll || !watchers[table].has(rec.coll)) return;
        const w = watchers[table].get(rec.coll);
        if(p.eventType==='DELETE'){ w.rows.delete(rec.id); emit(table, rec.coll); return }
        // Large rows can arrive without their data; fetch them when that happens.
        if(rec.data && typeof rec.data==='object'){ w.rows.set(rec.id, rec.data); emit(table, rec.coll) }
        else loadOne(table, rec.coll, rec.id);
      })
      .subscribe(status=>{
        if(status==='SUBSCRIBED'){ if(wasDown){ watchers[table].forEach((_, coll)=>loadAll(table, coll)) } wasDown = false }
        else if(status==='CHANNEL_ERROR' || status==='TIMED_OUT' || status==='CLOSED') wasDown = true;
      });
  }
  // Phones and tablets drop live connections in the background, so refresh on return.
  const reloadAll = ()=>Promise.all(Object.keys(watchers).flatMap(table=>[...watchers[table].keys()].map(coll=>loadAll(table, coll))));
  window.__reloadData = reloadAll;
  document.addEventListener('visibilitychange', ()=>{ if(document.visibilityState==='visible') reloadAll() });
  window.addEventListener('online', reloadAll);
  return {
    collection(path){
      const m = sbPath(path);
      return {
        onSnapshot(cb, err){
          let w = watchers[m.table].get(m.coll);
          if(!w){ w = {rows:new Map(), cbs:[], loaded:false}; watchers[m.table].set(m.coll, w) }
          w.cbs.push({cb, err});
          ensureChannel(m.table);
          if(w.loaded) emit(m.table, m.coll); else loadAll(m.table, m.coll);
          return ()=>{ w.cbs = w.cbs.filter(x=>x.cb!==cb) };
        }
      };
    },
    doc(path){
      const m = sbPath(path);
      return {
        async set(data){
          const {error} = await sb.from(m.table).upsert({coll:m.coll, id:m.id, data, updated_at:new Date().toISOString()});
          if(error) throw sbError(error);
          const w = watchers[m.table].get(m.coll); if(w){ w.rows.set(m.id, data) }
        },
        async delete(){
          const {error} = await sb.from(m.table).delete().eq('coll', m.coll).eq('id', m.id);
          if(error) throw sbError(error);
          const w = watchers[m.table].get(m.coll); if(w){ w.rows.delete(m.id) }
        }
      };
    }
  };
}

/* ---- Organiser sign-in ---- */
const AUTH = {sb:null, user:null, role:null, organisers:[]};
async function loadRole(){
  const {data:{session}} = await AUTH.sb.auth.getSession();
  AUTH.user = session?.user || null;
  AUTH.role = null;
  if(AUTH.user){ const {data, error} = await AUTH.sb.rpc('my_role'); if(!error) AUTH.role = data || null }
  STORE.admin = !!AUTH.role;
  STORE.owner = AUTH.role==='owner';
}
async function signIn(){
  if(!AUTH.sb){ toast('Still connecting. Try again in a moment.', true); return }
  const email = document.getElementById('si_email').value.trim().toLowerCase(), pw = document.getElementById('si_pw').value;
  if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)){ toast('Enter your email address', true); return }
  if(pw.length<8){ toast('Passwords are at least 8 characters', true); return }
  setBusy('si_btn', true);
  const {error} = await AUTH.sb.auth.signInWithPassword({email, password:pw});
  setBusy('si_btn', false);
  if(error){
    toast(/confirm/i.test(error.message) ? 'Confirm your email first: open the link we emailed you.' : /invalid/i.test(error.message) ? 'Wrong email or password' : error.message, true);
    return;
  }
  location.reload();
}
async function signUp(){
  if(!AUTH.sb){ toast('Still connecting. Try again in a moment.', true); return }
  const email = document.getElementById('si_email').value.trim().toLowerCase(), pw = document.getElementById('si_pw').value;
  if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)){ toast('Enter your email address', true); return }
  if(pw.length<8){ toast('Choose a password with at least 8 characters', true); return }
  setBusy('su_btn', true);
  const {data, error} = await AUTH.sb.auth.signUp({email, password:pw, options:{emailRedirectTo: location.origin + '/#admin'}});
  setBusy('su_btn', false);
  if(error){ toast(error.message, true); return }
  if(data.session){ location.reload(); return }
  document.getElementById('si_msg').innerHTML = `<div class="config-helper"><b>Check your email.</b> We sent a confirmation link to ${esc(email)}. Open it, then come back here and sign in.</div>`;
}
async function forgotPassword(){
  if(!AUTH.sb){ toast('Still connecting. Try again in a moment.', true); return }
  const email = document.getElementById('si_email').value.trim().toLowerCase();
  if(!email){ toast('Enter your email first', true); document.getElementById('si_email').focus(); return }
  const {error} = await AUTH.sb.auth.resetPasswordForEmail(email, {redirectTo: location.origin + '/#reset'});
  if(error){ toast(error.message, true); return }
  document.getElementById('si_msg').innerHTML = `<div class="config-helper">If ${esc(email)} has an account, a link to reset the password is on its way.</div>`;
}
async function signOut(){
  if(!AUTH.sb){ toast('Still connecting. Try again in a moment.', true); return }
  const ok = await confirmDialog('Sign out', 'Sign out of organiser tools on this device?', 'Sign out');
  if(!ok) return;
  try{ localStorage.removeItem(ROLE_KEY) }catch{}
  await AUTH.sb.auth.signOut();
  location.hash = ''; location.reload();
}
function setBusy(id, on){ const b = document.getElementById(id); if(b){ b.disabled = on; b.classList.toggle('busy', on) } }

function renderSignIn(main, mark){
  const signedInNotOrganiser = !!AUTH.user;
  main.innerHTML = `
    <div class="login-wrap"><div class="login-card">
      <div class="login-brand">${mark}<h1>Organiser sign in</h1><p>Players, fixtures and results are managed by the community's organisers. Everyone else can follow along from the other pages.</p></div>
      ${signedInNotOrganiser ? `
        <div class="config-helper">You're signed in as <b>${esc(AUTH.user.email)}</b>, but that email isn't on the organiser list yet. Ask the community owner to add it in the Admin Panel, then reload.</div>
        <button type="button" class="btn btn-secondary btn-block mt-16" onclick="signOut()">Sign out</button>` : `
        <div class="form-group"><label class="form-label" for="si_email">Email</label><input class="form-input" type="email" id="si_email" autocomplete="email" placeholder="you@example.com"></div>
        <div class="form-group"><label class="form-label" for="si_pw">Password</label><input class="form-input" type="password" id="si_pw" autocomplete="current-password" placeholder="At least 8 characters" onkeydown="if(event.key==='Enter')signIn()"></div>
        <button type="button" class="btn btn-primary btn-block" id="si_btn" onclick="signIn()">Sign in</button>
        <div class="signin-alt">
          <button type="button" class="btn-link" onclick="forgotPassword()">Forgot password?</button>
          <span>First time? <button type="button" class="btn-link" id="su_btn" onclick="signUp()">Create your account</button></span>
        </div>
        <div id="si_msg"></div>
        <div class="text-xs text-muted" style="text-align:center;margin-top:14px">Only emails on the organiser list can manage the community. Creating an account with another email gives view-only access.</div>`}
    </div></div>`;
  setTimeout(()=>document.getElementById('si_email')?.focus(), 50);
}

function renderResetPassword(main, mark){
  main.innerHTML = `
    <div class="login-wrap"><div class="login-card">
      <div class="login-brand">${mark}<h1>Choose a new password</h1><p>Enter a new password for ${esc(AUTH.user?.email||'your account')}.</p></div>
      <div class="form-group"><label class="form-label" for="rp_pw">New password</label><input class="form-input" type="password" id="rp_pw" autocomplete="new-password" placeholder="At least 8 characters" onkeydown="if(event.key==='Enter')saveNewPassword()"></div>
      <button type="button" class="btn btn-primary btn-block" id="rp_btn" onclick="saveNewPassword()">Save password</button>
    </div></div>`;
}
async function saveNewPassword(){
  const pw = document.getElementById('rp_pw').value;
  if(pw.length<8){ toast('Use at least 8 characters', true); return }
  setBusy('rp_btn', true);
  const {error} = await AUTH.sb.auth.updateUser({password:pw});
  setBusy('rp_btn', false);
  if(error){ toast(error.message, true); return }
  STORE.resetMode = false; location.hash = '#admin'; location.reload();
}

/* ---- Organiser list (owner manages) ---- */
async function loadOrganisers(){
  const {data, error} = await AUTH.sb.from('organisers').select('email,role,added_at').order('role', {ascending:false}).order('email');
  AUTH.orgLoaded = true;
  if(!error){ AUTH.organisers = data || []; if(currentView==='admin') renderOrganiserList() }
}
function organisersCardHTML(){
  return `
    <section class="card card-navy" style="display:flex;flex-direction:column;gap:12px">
      <h2 class="card-title">Organisers</h2>
      <p style="color:var(--on-navy-soft);font-size:14px">Signed in as <b style="color:#fff">${esc(AUTH.user?.email||'')}</b> (${AUTH.role==='owner'?'owner':'organiser'}). People on this list can manage players, tournaments and results after signing in. Everyone else sees results read-only.</p>
      <div id="orgList" class="org-list"><div class="text-sm" style="color:var(--on-navy-soft)">Loading…</div></div>
      ${STORE.owner ? `<div class="org-add"><input class="form-input" type="email" id="org_email" placeholder="Add organiser email" aria-label="Organiser email" onkeydown="if(event.key==='Enter')addOrganiser()"><button type="button" class="btn btn-primary" onclick="addOrganiser()">Add</button></div>
      <div class="text-xs" style="color:var(--on-navy-soft)">They create their account with this email from the Admin Panel sign-in page.</div>` : ''}
      <div class="toolbar-actions" style="margin-top:auto"><button type="button" class="btn btn-outline-navy" onclick="signOut()">Sign out</button></div>
    </section>`;
}
function renderOrganiserList(){
  const el = document.getElementById('orgList'); if(!el) return;
  if(!AUTH.orgLoaded){ el.innerHTML = '<div class="text-sm" style="color:var(--on-navy-soft)">Loading…</div>'; return }
  el.innerHTML = AUTH.organisers.map(o=>`<div class="org-row"><span class="org-email">${esc(o.email)}</span><span class="org-role">${o.role==='owner'?'Owner':'Organiser'}</span>${STORE.owner && o.role!=='owner' ? `<button type="button" class="btn btn-sm btn-outline-navy" onclick="removeOrganiser('${esc(o.email)}')">Remove</button>`:''}</div>`).join('') || '<div class="text-sm">No organisers yet</div>';
}
async function addOrganiser(){
  const inp = document.getElementById('org_email'); const email = inp.value.trim().toLowerCase();
  if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)){ toast('Enter a valid email', true); return }
  const {error} = await AUTH.sb.from('organisers').insert({email, role:'organiser'});
  if(error){ toast(/duplicate/i.test(error.message) ? 'That email is already an organiser' : 'Could not add organiser', true); return }
  inp.value = ''; toast('Organiser added'); loadOrganisers();
}
async function removeOrganiser(email){
  const ok = await confirmDialog('Remove organiser', `Remove ${email}? They will lose access to organiser tools.`, 'Remove');
  if(!ok) return;
  const {error} = await AUTH.sb.from('organisers').delete().eq('email', email);
  if(error){ toast('Could not remove organiser', true); return }
  toast('Organiser removed'); loadOrganisers();
}

/* ---- Push notifications ---- */
const PUSH = {supported:false, sub:null, reg:null};
function urlB64ToUint8(b64){ const p = '='.repeat((4 - b64.length % 4) % 4); const s = atob((b64 + p).replace(/-/g,'+').replace(/_/g,'/')); return Uint8Array.from(s, c=>c.charCodeAt(0)) }
function isStandalone(){ return window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true }
async function initPush(){
  PUSH.supported = 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window;
  if(!('serviceWorker' in navigator)) return;
  try{
    PUSH.reg = await navigator.serviceWorker.register('/sw.js');
    watchForUpdates(PUSH.reg);
    if(PUSH.supported) PUSH.sub = await PUSH.reg.pushManager.getSubscription();
    if(PUSH.sub) AUTH.sb.rpc('push_subscribe', subArgs(PUSH.sub)); // keep the server copy fresh
  }catch(e){ console.warn('service worker', e) }
  renderBell(); if(NOTIF.open) renderNotifPanel();
}
function subArgs(sub){ const j = sub.toJSON(); return {p_endpoint:j.endpoint, p_p256dh:j.keys.p256dh, p_auth:j.keys.auth} }
function pushState(){
  if(!PUSH.supported) return detectDevice()==='ios' && !isStandalone() ? 'ios-install' : 'unsupported';
  if(Notification.permission==='denied') return 'denied';
  return PUSH.sub ? 'on' : 'off';
}
async function enablePush(){
  if(!PUSH.reg){ toast('Notifications are still loading. Try again in a moment.', true); return }
  try{
    const perm = await Notification.requestPermission();
    if(perm!=='granted'){ toast('Notifications were not allowed', true); renderNotifPanel(); return }
    PUSH.sub = await PUSH.reg.pushManager.subscribe({userVisibleOnly:true, applicationServerKey:urlB64ToUint8(VAPID_PUBLIC)});
    const {error} = await AUTH.sb.rpc('push_subscribe', subArgs(PUSH.sub));
    if(error) throw error;
    try{ const me = LS.get('me', null); if(me) AUTH.sb.rpc('push_set_player', {p_endpoint:PUSH.sub.endpoint, p_player:me}).then(()=>{}, ()=>{}) }catch{}
    toast('Notifications on. You’ll hear about results, draws and champions.');
  }catch(e){ console.error(e); toast('Could not turn on notifications on this device', true) }
  renderBell(); if(NOTIF.open) renderNotifPanel();
}
async function disablePush(){
  try{ if(PUSH.sub){ await AUTH.sb.rpc('push_unsubscribe', {p_endpoint:PUSH.sub.endpoint}); await PUSH.sub.unsubscribe() } }catch(e){ console.error(e) }
  PUSH.sub = null; toast('Notifications off on this device');
  renderBell(); if(NOTIF.open) renderNotifPanel();
}
function pushControlHTML(){
  const st = pushState();
  if(st==='on') return `<div class="push-row on"><span><b>Notifications are on</b><span>Results, draws and champions arrive on this device even when the app is closed.</span></span><button type="button" class="btn btn-ghost btn-sm" onclick="disablePush()">Turn off</button></div>`;
  if(st==='off') return `<div class="push-row"><span><b>Get notifications</b><span>Results, draws and champions, even when the app is closed.</span></span><button type="button" class="btn btn-primary btn-sm" onclick="enablePush()">Turn on</button></div>`;
  if(st==='denied') return `<div class="push-row"><span><b>Notifications are blocked</b><span>Allow notifications for this site in your browser or phone settings, then reload.</span></span></div>`;
  if(st==='ios-install') return `<div class="push-row"><span><b>Notifications on iPhone</b><span>Add the app to your home screen first, then open it from there and turn notifications on.</span></span><button type="button" class="btn btn-primary btn-sm" onclick="toggleNotifPanel(false);openInstallModal()">How</button></div>`;
  return `<div class="push-row"><span><b>Notifications</b><span>This browser can't receive notifications. Updates still show here while the app is open.</span></span></div>`;
}

/* ---- Native install prompt (Android / desktop Chrome) ---- */
let deferredInstall = null;
window.addEventListener('beforeinstallprompt', e=>{ e.preventDefault(); deferredInstall = e; if(currentView==='dashboard') renderDashboard() });
window.addEventListener('appinstalled', ()=>{ deferredInstall = null; nsave('install_hide', true); toast('Installed. Find it on your home screen.'); document.getElementById('installBanner')?.remove() });
async function installApp(){
  if(deferredInstall){ deferredInstall.prompt(); const r = await deferredInstall.userChoice.catch(()=>null); deferredInstall = null; if(r && r.outcome==='accepted') hideInstallBanner(); return }
  openInstallModal();
}

/* =========================
   UTILITIES
   ========================= */
function uid(){ return Date.now().toString(36) + Math.random().toString(36).slice(2,9) }
const clone = x => JSON.parse(JSON.stringify(x));
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const slug = s => (String(s || 'export').replace(/[^a-z0-9]+/gi,'_').replace(/^_+|_+$/g,'') || 'export');
const hasScore = v => v !== null && v !== undefined && v !== '' && !Number.isNaN(v);
/* A real result: both scores in and not an automatic 0-0 recorded at the deadline (those give no points). */
/* A match that was really played: not an automatic 0-0 at the deadline and not a forfeit (3-0 walkover). */
const realResult = f => !!f && hasScore(f.score1) && hasScore(f.score2) && !f.autoDraw && !f.forfeit;
/* Group-stage deadline (saved in Maldives time, UTC+5). Scores can be edited up to 30 minutes after it, then they lock. */
function deadlineMsOf(v){ if(!v) return NaN; const s = String(v); return Date.parse(/([zZ]|[+-]\d\d:?\d\d)$/.test(s) ? s : (s.length===16 ? s+':00' : s) + '+05:00') }
const GROUP_EDIT_GRACE = 30*60*1000;
function groupLocked(t){ const d = deadlineMsOf(t?.groupDeadline); return !!(t && t.format!=='single_elimination' && Number.isFinite(d) && Date.now() > d + GROUP_EDIT_GRACE) }
function groupLockAt(t){ const d = deadlineMsOf(t?.groupDeadline); return Number.isFinite(d) ? new Date(d + GROUP_EDIT_GRACE) : null }
function shuffle(arr){ const a=[...arr]; for(let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]] } return a }
function localDT(d){ const z=n=>String(n).padStart(2,'0'); return `${d.getFullYear()}-${z(d.getMonth()+1)}-${z(d.getDate())}T${z(d.getHours())}:${z(d.getMinutes())}` }
/* Date + time picker pair: a calendar for the date, a clock for the time. Read with readDT(id). */
function dtField(id, value, defTime='23:59', attrs=''){
  const [d, t] = String(value||'').split('T');
  return `<div class="dt-field" id="${id}" data-deftime="${defTime}" ${attrs}>
    <label class="dt-part" title="Pick a date"><span class="dt-icon" aria-hidden="true">${ic('calendar',18)}</span><input type="date" id="${id}_d" value="${d||''}" onclick="openPicker(this)" onchange="dtChanged('${id}')" aria-label="Date"></label>
    <label class="dt-part" title="Pick a time"><span class="dt-icon" aria-hidden="true">${ic('clock',18)}</span><input type="time" id="${id}_t" value="${(t||'').slice(0,5)}" onclick="openPicker(this)" aria-label="Time"></label>
    <button type="button" class="dt-clear" onclick="clearDT('${id}')" aria-label="Clear date and time" title="Clear">${ICON_X}</button>
  </div>`;
}
function openPicker(el){ try{ if(el.showPicker) el.showPicker() }catch{} }
function dtChanged(id){ const t = document.getElementById(id+'_t'); const d = document.getElementById(id+'_d'); if(d.value && t && !t.value) t.value = document.getElementById(id).dataset.deftime || '23:59' }
function clearDT(id){ const d = document.getElementById(id+'_d'); d.value = ''; document.getElementById(id+'_t').value = ''; d.dispatchEvent(new Event('change', {bubbles:true})) }
function readDT(id){ const d = document.getElementById(id+'_d')?.value; if(!d) return ''; const t = document.getElementById(id+'_t')?.value || document.getElementById(id)?.dataset.deftime || '23:59'; return `${d}T${t}` }

function fmtDate(d){ if(!d) return '—'; const dt=new Date(d); if(isNaN(dt)) return '—'; return dt.toLocaleDateString('en-GB',{day:'2-digit',month:'short',year:'numeric'}) }
function fmtDateTime(d){ if(!d) return '—'; const dt=new Date(d); if(isNaN(dt)) return '—'; return dt.toLocaleDateString('en-GB',{day:'2-digit',month:'short',year:'numeric'}) + ' · ' + dt.toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit'}) }
function nextPow2(n){ let p=1; while(p<n) p*=2; return p }
const ICON_DL = ic('download', 15);

/* =========================
   DATA LAYER
   Shared mode: artifact db (players/{id}, tournaments/{id}), admins = owner + editors.
   Local mode: this browser's localStorage, admin via password (original behaviour).
   ========================= */
const STORE = { mode:'pending', players:[], tournaments:[], hof:[], settings:{}, cover:{}, slides:{}, sidecard:{}, hofcover:{}, phones:{}, admin:false, db:null, chains:{}, loaded:{players:false,tournaments:false}, offlineInViewer:false };

const LS = {
  get(k, d){ try{ const v = localStorage.getItem('mec_'+k); return v ? JSON.parse(v) : d }catch{ return d } },
  set(k, v){ try{ localStorage.setItem('mec_'+k, JSON.stringify(v)) }catch{ toast('This browser blocked saving. Changes will be lost on reload.', true) } }
};

const COLL = {players:'players', tournaments:'tournaments', hof:'halloffame'};
const HOF_TYPE_ORDER = {champion:0, runner_up:1, third:2, award:3};
function hofWhen(h){
  const src = h.sourceId && (typeof STORE!=='undefined') ? STORE.tournaments.find(t=>t.id===h.sourceId) : null;
  if(src && src.completedAt) return String(src.completedAt);
  if(h.when) return String(h.when);
  const d = String(h.date||'');
  return d.length===4 ? d+'-12-31' : d.length===7 ? d+'-31' : d;
}
const hofSort = (a,b)=> hofWhen(b).localeCompare(hofWhen(a)) || String(b.createdAt||'').localeCompare(String(a.createdAt||'')) || (HOF_TYPE_ORDER[a.type]??9)-(HOF_TYPE_ORDER[b.type]??9);
const DB = {
  get(key, def){
    if(COLL[key]) return clone(STORE[key]);
    return LS.get(key, def ?? null);
  },
  sys:false,
  set(key, val){
    if(key==='tournaments' && Array.isArray(val) && Array.isArray(STORE.tournaments)){
      const held = completedWriteBlocked(STORE.tournaments, val);
      if(held){
        const pending = clone(val);
        if(!lockPromptOpen){
          lockPromptOpen = true;
          // Wait for the window that made the change to close, then ask.
          setTimeout(async ()=>{
            const ok = await unlockCompleted(held.id, ()=>{});
            lockPromptOpen = false;
            if(ok){ DB.set(key, pending); rerender(); toast('Saved') } else rerender();
          }, 420);
        }
        setTimeout(()=>{ if(typeof rerender==='function') rerender() }, 0);
        return;
      }
    }
    if(COLL[key]){
      const prev = STORE[key];
      STORE[key] = clone(val);
      if(STORE.mode==='shared') syncCollection(COLL[key], prev, STORE[key]);
      else LS.set(key, STORE[key]);
      return;
    }
    LS.set(key, val);
  }
};

function syncCollection(key, prev, next){
  const before = new Map(prev.map(x=>[x.id, JSON.stringify(x)]));
  const ids = new Set();
  next.forEach(x=>{
    ids.add(x.id);
    const json = JSON.stringify(x);
    if(before.get(x.id) !== json) queueWrite(`${key}/${x.id}`, ()=>STORE.db.doc(`${key}/${x.id}`).set(JSON.parse(json)));
  });
  prev.forEach(x=>{ if(!ids.has(x.id)) queueWrite(`${key}/${x.id}`, ()=>STORE.db.doc(`${key}/${x.id}`).delete()) });
}

function queueWrite(path, fn){
  STORE.lastLocalWrite = Date.now();
  const run = () => fn().catch(async e=>{
    if(e && e.code==='unavailable'){ await new Promise(r=>setTimeout(r, 400+Math.random()*900)); return fn() }
    throw e;
  });
  STORE.chains[path] = (STORE.chains[path] || LIVE_READY).then(run).then(()=>scheduleOffload()).catch(e=>{
    console.error(e);
    const code = e && e.code;
    if(/GROUP_LOCKED/.test(String(e && (e.message || e)))) toast('Group stage results are locked 30 minutes after the deadline. That change was not saved.', true);
    else if(code==='invalid_argument') toast('Save refused: only signed-in organisers can change community data. Sign in again from the Admin Panel.', true);
    else if(code==='quota_exceeded') toast('Storage is full. Delete old tournaments or player photos, then try again.', true);
    else toast('A change could not be saved. Check your connection and try again.', true);
  });
}

/* Phone numbers live under data/private, which only organisers can read or write. */
const PHONE_PATH = 'data/private/phones';
function setPhone(pid, phone){
  const next = {...STORE.phones};
  if(phone) next[pid] = phone; else delete next[pid];
  STORE.phones = next;
  if(STORE.mode==='shared') queueWrite(`${PHONE_PATH}/${pid}`, ()=> phone ? STORE.db.doc(`${PHONE_PATH}/${pid}`).set({phone}) : STORE.db.doc(`${PHONE_PATH}/${pid}`).delete());
  else LS.set('phones', next);
}
function savePicDoc(key, image){
  // Other fields of the same doc (e.g. the Hall of Fame trophy kept with the Hall of Fame picture) are kept.
  const {image:_i, updatedAt:_u, ...rest} = STORE[key] || {};
  STORE[key] = image ? {...rest, image, updatedAt:new Date().toISOString()} : (Object.keys(rest).length ? {...rest, updatedAt:new Date().toISOString()} : {});
  const keep = Object.keys(STORE[key]).length;
  if(STORE.mode==='shared') queueWrite('settings/'+key, ()=> keep ? STORE.db.doc('settings/'+key).set(clone(STORE[key])) : STORE.db.doc('settings/'+key).delete());
  else LS.set(key, STORE[key]);
}
/* Hall of Fame trophy picture (optional): kept in the same settings doc as the Hall of Fame picture. */
async function saveHofTrophy(image){
  if(image && isDataImg(image) && AUTH.sb && isAdmin()){ try{ image = await uploadDataUrl(image, 'brand') }catch(e){ console.warn('Trophy upload later', e) } }
  const cur = {...(STORE.hofcover||{})};
  if(image) cur.trophy = image; else delete cur.trophy;
  cur.updatedAt = new Date().toISOString();
  const keep = !!(cur.image || cur.trophy);
  STORE.hofcover = keep ? cur : {};
  if(STORE.mode==='shared') queueWrite('settings/hofcover', ()=> keep ? STORE.db.doc('settings/hofcover').set(clone(STORE.hofcover)) : STORE.db.doc('settings/hofcover').delete());
  else LS.set('hofcover', STORE.hofcover);
}
function openHofTrophyModal(){
  if(!isAdmin()){ toast('Admin access required', true); return }
  openModal(`
    <div class="modal-head"><div class="modal-title">Hall of Fame trophy</div><button type="button" class="btn btn-ghost btn-icon" onclick="closeModal()" aria-label="Close">${ICON_X}</button></div>
    <div class="modal-body">${imageFieldHTML('trophy', 'Trophy picture', 'Use a picture you are allowed to use (your own, or one you have a licence for). A PNG with a transparent background works best: the shine then follows the trophy\'s shape. It turns and shines on the Hall of Fame page. Remove it to go back to the drawn trophy.', true)}</div>
    <div class="modal-foot"><button type="button" class="btn btn-secondary" onclick="closeModal()">Cancel</button><button type="button" class="btn btn-primary" onclick="saveHofTrophyFromModal()">Save trophy</button></div>`, 'lg');
  initImageField('trophy', {shape:'square', fit:'contain', out:640, maxChars:400000, srcMax:2000, keepSrc:false, rec:IMG_SIZES.logo}, STORE.hofcover?.trophy ? {image:STORE.hofcover.trophy} : null);
}
async function saveHofTrophyFromModal(){
  const v = imageFieldValue('trophy');
  if(v===undefined){ closeModal(); return }
  closeModal();
  await saveHofTrophy(v ? v.image : null);
  rerender();
  toast(v ? 'Trophy updated' : 'Trophy removed');
}
const PIC_SLOTS = {
  hofcover: {title:'Hall of Fame picture', label:'Picture behind the Hall of Fame banner', hint:'A trophy lift or team photo works well. A dark blue shade keeps the title readable. Remove it to go back to plain navy.', opts:{shape:'wide', fit:'cover', aspect:3.5, out:1400, maxChars:220000, srcMax:2000, keepSrc:false, rec:{w:1400, h:400, minW:1050, minH:300, ratio:'7:2 (wide)', fmt:'JPG'}}, done:'Hall of Fame picture'}
};
function openPicModal(key){
  if(!isAdmin()){ toast('Admin access required', true); return }
  const slot = PIC_SLOTS[key];
  openModal(`
    <div class="modal-head"><div class="modal-title">${slot.title}</div><button type="button" class="btn btn-ghost btn-icon" onclick="closeModal()" aria-label="Close">${ICON_X}</button></div>
    <div class="modal-body">${imageFieldHTML('pic', slot.label, slot.hint, true)}</div>
    <div class="modal-foot"><button type="button" class="btn btn-secondary" onclick="closeModal()">Cancel</button><button type="button" class="btn btn-primary" onclick="savePicFromModal('${key}')">Save picture</button></div>`, 'lg');
  initImageField('pic', slot.opts, STORE[key]?.image ? {image:STORE[key].image} : null);
}
function savePicFromModal(key){
  const v = imageFieldValue('pic');
  if(v===undefined){ closeModal(); return }
  savePicDoc(key, v ? v.image : null);
  closeModal(); rerender();
  toast(`${PIC_SLOTS[key].done} ${v?'updated':'removed'}`);
}
function saveSideCard(image){
  STORE.sidecard = image ? {image, updatedAt:new Date().toISOString()} : {};
  if(STORE.mode==='shared') queueWrite('settings/sidecard', ()=> image ? STORE.db.doc('settings/sidecard').set(clone(STORE.sidecard)) : STORE.db.doc('settings/sidecard').delete());
  else LS.set('sidecard', STORE.sidecard);
}
function saveCover(image){
  STORE.cover = image ? {image, updatedAt:new Date().toISOString()} : {};
  if(STORE.mode==='shared') queueWrite('settings/cover', ()=> image ? STORE.db.doc('settings/cover').set(clone(STORE.cover)) : STORE.db.doc('settings/cover').delete());
  else LS.set('cover', STORE.cover);
}

/* Dashboard slideshow: one settings doc {items:[{id,image,name}]} */
function heroSlides(){ const it = Array.isArray(STORE.slides?.items) ? STORE.slides.items.filter(x=>x && isImgSrc(x.image)) : []; return it.length ? it : (STORE.cover?.image ? [{id:'cover', image:STORE.cover.image, name:''}] : []) }
function saveSlides(items){
  STORE.slides = items.length ? {items, updatedAt:new Date().toISOString()} : {};
  if(STORE.mode==='shared') queueWrite('settings/slides', ()=> items.length ? STORE.db.doc('settings/slides').set(clone(STORE.slides)) : STORE.db.doc('settings/slides').delete());
  else LS.set('slides', STORE.slides);
}

function saveSettings(patch){
  const next = {...STORE.settings};
  Object.entries(patch).forEach(([k,v])=>{ if(v===undefined) return; next[k] = v });
  STORE.settings = next;
  if(STORE.mode==='shared') queueWrite('settings/community', ()=>STORE.db.doc('settings/community').set(clone(next)));
  else LS.set('settings', next);
}

const commName = () => (STORE.settings?.name || 'MG EFOOTBALL').trim() || 'MG EFOOTBALL';
const commTag = () => (STORE.settings?.tagline ?? 'eFOOTBALL COMMUNITY').trim();
const commFull = () => [commName(), commTag()].filter(Boolean).join(' ');
const titleCase = x => x.replace(/\S+/g, w => /^e[A-Z]/.test(w) ? w : w.charAt(0).toUpperCase()+w.slice(1).toLowerCase());
/* Names typed in capitals read as shouting next to normal text. "MG EFOOTBALL" -> "MG eFootball",
   "FAAFU PES COMMUNITY" -> "Faafu PES Community". Short words stay as initials; mixed-case names are left alone. */
const niceName = x => { x = String(x||'').trim(); if(!x || /[a-z]/.test(x)) return x;
  return x.replace(/[A-Za-z][\w'’-]*/g, w => /^efootball$/i.test(w) ? 'eFootball' : w.length<=3 || !/[AEIOU]/i.test(w) ? w : w.charAt(0)+w.slice(1).toLowerCase()) };

const DEFAULT_MARK = size => `<svg width="${Math.round(size*0.6)}" height="${Math.round(size*0.6)}" viewBox="0 0 24 24" fill="none" stroke="#3D8BFF" stroke-width="2.6" stroke-linejoin="round" aria-hidden="true"><path d="M3 19V5l9 8 9-8v14"/></svg>`;
/* Outline of the MC community logo (same shape as on the opening screen), used as a background motif. */
const MC_OUTLINE = cls => `<svg class="${cls}" viewBox="-8 -8 1949 568" fill="none" stroke="#5EC8FF" stroke-width="6" aria-hidden="true"><path d="M552 0H758L206 552H0Z"/><path d="M821 0H1026L474 552H269Z"/><path d="M1089 0H1295L743 552H537Z"/><path d="M1396 0H1933L1795 138H1464L1188 414H1521L1383 552H847Z"/></svg>`;
function communityMark(size){
  const logo = STORE.settings?.logo;
  if(logo && isImgSrc(logo)) return `<span class="logo-mark has-img" style="width:${size}px;height:${size}px"><img src="${esc(logo)}"${imgAttrs(logo)} alt="${esc(commFull())} logo"></span>`;
  return `<span class="logo-mark" style="width:${size}px;height:${size}px">${DEFAULT_MARK(size)}</span>`;
}
function tournamentLogo(t, size, cls=''){
  if(t && t.logo && isImgSrc(t.logo)) return `<span class="t-logo ${cls}" style="width:${size}px;height:${size}px"><img src="${esc(t.logo)}"${imgAttrs(t.logo)} alt=""></span>`;
  return '';
}

function isAdmin(){
  return canManage() && isUnlocked();
}

/* ---- Contact an admin (Telegram) ---- */
const ADMIN_PHONE = '7376040';
const ADMIN_TG_LINK = 'https://t.me/+960' + ADMIN_PHONE;
function contactAdminBtn(cls='', label='Contact an admin'){
  return `<a class="btn btn-tg contact-admin ${cls}" href="${ADMIN_TG_LINK}" target="_blank" rel="noopener noreferrer">${TG_SVG}<span>${label}</span></a>`;
}

/* ---- Hall of Fame emblem: a 3D gold trophy with golden leaves, on a dark pedestal.
   It turns all the time and a light sweeps across it. Drawn and animated as vectors, so it stays sharp. ---- */
const HOF_LEAVES = (()=>{
  // Wing-like golden leaves rising beside the cup, largest at the bottom; the right side mirrors the left.
  const out = [];
  for(let i=0;i<7;i++){
    const x = 38 - i*1.3, y = 62 - i*7.4, rot = -12 - i*10, s = 1.18 - i*0.06;
    const tr = `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${rot}) scale(${s.toFixed(2)})`;
    out.push(`<path d="M0 0C-3 -5.5 -12 -10.5 -25 -10.5C-20 -6.5 -16 -3.5 -12.5 -1.6C-8 .8 -4 1.6 0 0Z" fill="url(#h4Leaf)" stroke="#9A4A00" stroke-width=".45" transform="${tr}"/><path d="M-2 -1C-7 -3.6 -14 -6.4 -21 -8.6" fill="none" stroke="#FFF3C4" stroke-opacity=".75" stroke-width=".8" stroke-linecap="round" transform="${tr}"/>`);
  }
  const left = out.join('');
  return `<g>${left}</g><g transform="translate(100 0) scale(-1 1)">${left}</g>`;
})();
function hofEmblemHTML(){
  const pic = STORE.hofcover?.trophy;
  if(pic && isImgSrc(pic)) return `<div class="hof-emblem4 has-pic" aria-hidden="true">
    <span class="he4-glow"></span>
    <span class="he5-stage"><span class="he5-spin" style="--trophy:${cssUrl(pic)}"><img src="${esc(pic)}"${imgAttrs(pic)} alt=""><i class="he5-shine"></i></span></span>
  </div>`;
  const state = typeof HOF3D!=='undefined' ? (HOF3D.failed ? 'fallback' : 'wait3d') : 'wait3d';
  return `<div class="hof-emblem4 ${state}" aria-hidden="true">
    <span class="he4-glow"></span>
    <svg class="he4-svg" viewBox="0 0 100 100">
      <defs>
        <linearGradient id="h4Gold" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stop-color="#6B3F00"/><stop offset=".18" stop-color="#C98400"/><stop offset=".36" stop-color="#FFD25A"/>
          <stop offset=".47" stop-color="#FFF4C9"/><stop offset=".6" stop-color="#FFC22E"/><stop offset=".84" stop-color="#B87400"/><stop offset="1" stop-color="#5E3600"/>
        </linearGradient>
        <linearGradient id="h4Leaf" x1="1" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#FF7A00"/><stop offset=".45" stop-color="#FFB320"/><stop offset="1" stop-color="#FFE7A3"/></linearGradient>
        <linearGradient id="h4Base" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4A3524"/><stop offset=".5" stop-color="#22160D"/><stop offset="1" stop-color="#0E0905"/></linearGradient>
        <linearGradient id="h4Silver" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#7D8594"/><stop offset=".45" stop-color="#F4F7FB"/><stop offset="1" stop-color="#6B7383"/></linearGradient>
        <radialGradient id="h4Core" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#FFD27A" stop-opacity="1"/><stop offset=".5" stop-color="#FF8A00" stop-opacity=".85"/><stop offset="1" stop-color="#FF6A00" stop-opacity="0"/></radialGradient>
        <linearGradient id="h4Shine" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".9"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
        <clipPath id="h4Clip"><path d="M33 27H67V40C67 51 59.5 57.5 50 57.5S33 51 33 40Z"/><path d="M36 27A14 12 0 0 1 64 27Z"/><path d="M46 57H54L53 70H47Z"/><path d="M41 70H59L62 76H38Z"/></clipPath>
        <filter id="h4Soft" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.4"/></filter>
      </defs>
      <ellipse cx="50" cy="95" rx="27" ry="3" fill="#000" opacity=".5" filter="url(#h4Soft)"/>
      <ellipse cx="50" cy="50" rx="22" ry="17" fill="url(#h4Core)" filter="url(#h4Soft)"/>
      <g transform="translate(50 0)"><g><animateTransform attributeName="transform" type="scale" values="1 1;-1 1;1 1" dur="5s" repeatCount="indefinite" calcMode="spline" keySplines=".45 0 .55 1;.45 0 .55 1"/><g transform="translate(-50 0)">${HOF_LEAVES}</g></g></g>
      <path d="M33 27H67V40C67 51 59.5 57.5 50 57.5S33 51 33 40Z" fill="url(#h4Gold)"/>
      <g transform="translate(50 0)"><g><animateTransform attributeName="transform" type="scale" values="1 1;-1 1;1 1" dur="5s" repeatCount="indefinite" calcMode="spline" keySplines=".45 0 .55 1;.45 0 .55 1"/><g transform="translate(-50 0)"><path d="M41 31L50 50L59 31H55.5L50 43L44.5 31Z" fill="#7A4600" opacity=".45"/><path d="M50 33.5l1.4 2.9 3.2.4-2.3 2.2.6 3.1-2.9-1.5-2.9 1.5.6-3.1-2.3-2.2 3.2-.4z" fill="#FFF1C2" opacity=".9"/></g></g></g>
      <path d="M36.5 31C36.3 41 38.5 48.5 43.5 53C40.6 47 39.6 39.5 39.8 31Z" fill="#fff" opacity=".5"/>
      <path d="M36 27A14 12 0 0 1 64 27Z" fill="url(#h4Gold)"/>
      <g transform="translate(50 0)"><g><animateTransform attributeName="transform" type="scale" values="1 1;-1 1;1 1" dur="5s" repeatCount="indefinite" calcMode="spline" keySplines=".45 0 .55 1;.45 0 .55 1"/><g transform="translate(-50 0)"><path d="M38.5 22.5Q50 19 61.5 22.5M37 25.5H63M44 16.5Q42 21 43 27M56 16.5Q58 21 57 27M50 15V27" fill="none" stroke="#9A5E00" stroke-width=".6" opacity=".7"/></g></g></g>
      <ellipse cx="50" cy="27" rx="17.5" ry="2.6" fill="#FFE7A0" stroke="#A86A00" stroke-width=".6"/>
      <path d="M46 57H54L53 70H47Z" fill="url(#h4Gold)"/>
      <ellipse cx="50" cy="61" rx="5.6" ry="2" fill="url(#h4Gold)"/>
      <ellipse cx="50" cy="66" rx="4.6" ry="1.6" fill="url(#h4Gold)"/>
      <path d="M41 70H59L62 76H38Z" fill="url(#h4Gold)"/>
      <rect x="31" y="76" width="38" height="5" rx="2" fill="url(#h4Silver)"/>
      <path d="M28 81H72L74.5 92H25.5Z" fill="url(#h4Base)"/>
      <rect x="25.5" y="91" width="49" height="3" rx="1.5" fill="#0B0704"/>
      <path d="M30 83H70" stroke="#FFFFFF" stroke-opacity=".18" stroke-width="1"/>
      <g clip-path="url(#h4Clip)"><rect x="-40" y="0" width="22" height="100" fill="url(#h4Shine)" transform="skewX(-16)">
        <animate attributeName="x" values="-40;125;125" keyTimes="0;.5;1" dur="2.8s" repeatCount="indefinite"/></rect></g>
    </svg>
  </div>`;
}

/* ---- Completed tournaments are locked: an organiser unlocks one (two confirmations) before anything changes ---- */
const COMPLETED_OPEN = new Set();
function completedLocked(t){ return !!t && t.status==='completed' && !COMPLETED_OPEN.has(t.id) }
function tAdmin(t){ return isAdmin() && !completedLocked(t) }
async function unlockCompleted(tid, then){
  const t = STORE.tournaments.find(x=>x.id===tid); if(!t) return false;
  if(!isAdmin()){ toast('Admin access required', true); return false }
  if(!completedLocked(t)) return true;
  const ok1 = await confirmDialog('Edit a completed tournament?', `“${t.name}” is finished. Changing it can change results, standings, the champion and the Hall of Fame.`, 'Continue');
  if(!ok1) return false;
  await new Promise(r=>setTimeout(r, 260));
  const ok2 = await confirmTwice(t);
  if(!ok2){ toast('Nothing was changed'); return false }
  COMPLETED_OPEN.add(tid);
  toast('Editing unlocked for this tournament');
  if(then) then(); else rerender();
  return true;
}
/* Second confirmation: the button stays off until the box is ticked. */
function confirmTwice(t){
  return new Promise(res=>{
    if(_confirmResolve){ const r=_confirmResolve; _confirmResolve=null; r(false) }
    openModal(`
      <div class="modal-head"><div class="modal-title">Confirm again</div><button class="btn btn-ghost btn-icon" onclick="resolveConfirm(false)" aria-label="Close">${ICON_X}</button></div>
      <div class="modal-body">
        <div class="lock2-warn">${ic('triangle-alert',22)}<p>You're about to unlock <b>${esc(t.name)}</b>. Every change you make is saved for everyone straight away.</p></div>
        <label class="lock2-check"><input type="checkbox" id="lock2Tick" onchange="document.getElementById('lock2Go').disabled=!this.checked"><span>I understand, let me edit this completed tournament</span></label>
      </div>
      <div class="modal-foot"><button class="btn btn-secondary" onclick="resolveConfirm(false)">Cancel</button><button class="btn btn-danger-solid" id="lock2Go" disabled onclick="resolveConfirm(true)">${ic('lock-open',16)} Unlock editing</button></div>
    `);
    _confirmResolve = res;
  });
}
function relockCompleted(tid){ COMPLETED_OPEN.delete(tid); toast('Locked again'); rerender() }
/* Safety net for every save: a change to a locked completed tournament is held back and asks for both confirmations first. */
let lockPromptOpen = false;
function completedWriteBlocked(prev, next){
  if(DB.sys) return null;
  const nextMap = new Map(next.map(x=>[x.id, x]));
  return prev.find(p=>completedLocked(p) && (!nextMap.has(p.id) || JSON.stringify(nextMap.get(p.id))!==JSON.stringify(p))) || null;
}

function initLocal(){
  STORE.mode = 'local';
  loadPinLocal();
  let players = LS.get('players', null);
  if(!players || players.length===0){
    players = [
      {id:uid(), name:'MG L30', achievements:'Champion Season 4'},
      {id:uid(), name:'AXE77', achievements:'Runner-up Season 3'},
      {id:uid(), name:'FALCON', achievements:'Champion Season 3'},
      {id:uid(), name:'PRODIGY'},{id:uid(), name:'NIGHT'},{id:uid(), name:'SHADOW'},{id:uid(), name:'RAVEN'},{id:uid(), name:'BLAZE'}
    ];
    LS.set('players', players);
  }
  STORE.players = players;
  STORE.tournaments = LS.get('tournaments', []) || [];
  STORE.settings = LS.get('settings', {}) || {};
  STORE.hof = (LS.get('hof', []) || []).sort(hofSort);
  STORE.cover = LS.get('cover', {}) || {};
  STORE.sidecard = LS.get('sidecard', {}) || {};
  STORE.hofcover = LS.get('hofcover', {}) || {};
  STORE.slides = LS.get('slides', {}) || {};
  STORE.phones = LS.get('phones', {}) || {};
  updateModeNote();
  rerender();
}

function attachShared(db){
  db.collection('halloffame').onSnapshot(snap=>{
    const arr = snap.docs.map(d=>({...clone(d.data()), id:d.id})).sort(hofSort);
    const same = JSON.stringify(arr)===JSON.stringify(STORE.hof);
    if(!same) STORE.hof = arr;
    STORE.loaded.hof = true;
    markLive('halloffame');
    if(same) return;
    if(STORE.loaded.players && STORE.loaded.tournaments) scheduleRender();
  }, ()=>{});
  db.collection('settings').onSnapshot(snap=>{
    const doc = snap.docs.find(d=>d.id==='community'), cov = snap.docs.find(d=>d.id==='cover'), sc = snap.docs.find(d=>d.id==='sidecard'), hc = snap.docs.find(d=>d.id==='hofcover'), sl = snap.docs.find(d=>d.id==='slides');
    const next = doc ? clone(doc.data()) : {}, nextCover = cov ? clone(cov.data()) : {}, nextSide = sc ? clone(sc.data()) : {}, nextHof = hc ? clone(hc.data()) : {}, nextSlides = sl ? clone(sl.data()) : {};
    if(JSON.stringify(next)===JSON.stringify(STORE.settings) && JSON.stringify(nextCover)===JSON.stringify(STORE.cover) && JSON.stringify(nextSide)===JSON.stringify(STORE.sidecard) && JSON.stringify(nextHof)===JSON.stringify(STORE.hofcover) && JSON.stringify(nextSlides)===JSON.stringify(STORE.slides)){ markLive('settings'); return }
    STORE.settings = next; STORE.cover = nextCover; STORE.sidecard = nextSide; STORE.hofcover = nextHof; STORE.slides = nextSlides;
    markLive('settings');
    if(STORE.loaded.players && STORE.loaded.tournaments) scheduleRender(); else renderChrome();
  }, ()=>{});
  ['players','tournaments'].forEach(key=>{
    db.collection(key).onSnapshot(snap=>{
      const arr = snap.docs.map(d=>({...clone(d.data()), id:d.id}));
      if(key==='tournaments') arr.sort((a,b)=>String(b.createdAt||'').localeCompare(String(a.createdAt||'')));
      if(key==='players') arr.sort((a,b)=>String(a.createdAt||a.id).localeCompare(String(b.createdAt||b.id)));
      const first = !STORE.loaded[key];
      STORE.loaded[key] = true;
      const same = !first && JSON.stringify(arr)===JSON.stringify(STORE[key]);
      if(!same) STORE[key] = arr;
      markLive(key);
      if(same) return;
      scheduleRender();
    }, ()=>{
      toast(STORE.live ? 'Live updates paused. Reconnecting…' : STORE.fromSnapshot ? "Can't reach the server right now. Showing the last saved results." : "Can't reach the server right now. Retrying…", true);
    });
  });
}

/* Phone numbers: organisers only, attached once the server confirms the role. */
let privateAttached = false;
function attachPrivate(db){
  if(privateAttached) return; privateAttached = true;
  db.collection(PHONE_PATH).onSnapshot(snap=>{
    const next = {}; snap.docs.forEach(d=>{ const v = d.data(); if(v && v.phone) next[d.id] = v.phone });
    if(JSON.stringify(next)===JSON.stringify(STORE.phones)) return;
    STORE.phones = next;
    if(STORE.loaded.players && STORE.loaded.tournaments) scheduleRender();
  }, ()=>{});
}

let renderQueued = false;
function scheduleRender(){
  if(renderQueued) return;
  renderQueued = true;
  requestAnimationFrame(()=>{ renderQueued=false; if(STORE.loaded.players && STORE.loaded.tournaments){ rerender(); applyHashRoute(); if(STORE.live){ scheduleUpdateCheck(); saveSnapshotSoon() } } });
}

async function boot(){
  STORE.mode = 'shared';
  STORE.pin = null; STORE.pinLoaded = true;
  const hint = readRoleHint();
  if(hint){ STORE.admin = true; STORE.owner = hint==='owner' }
  const snap = readSnapshot();
  if(snap){ applySnapshot(snap); scheduleRender() } else renderSkeleton();
  updateModeNote();
  const ok = await waitForSupabase();
  if(!ok){ if(snap) toast('You are offline. Showing the last saved results.', true); else renderOffline(); return }
  const sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY, {auth:{persistSession:true, autoRefreshToken:true, detectSessionInUrl:true}});
  AUTH.sb = sb;
  sb.auth.onAuthStateChange(ev=>{ if(ev==='PASSWORD_RECOVERY'){ STORE.resetMode = true; navigate('admin') } });
  STORE.db = makeSupabaseDb(sb);
  attachShared(STORE.db);
  try{ await loadRole() }catch(e){ console.error(e) }
  if(/type=recovery/.test(location.hash) || location.hash==='#reset') STORE.resetMode = !!AUTH.user;
  saveRoleHint();
  updateModeNote();
  if(STORE.admin){ attachPrivate(STORE.db); loadOrganisers() }
  scheduleRender();
  initPush();
}
function renderOffline(){
  window.__splashOffline = true;
  setHeader('Welcome', 'Dashboard');
  document.getElementById('main').innerHTML = `<div class="card empty"><div class="spin-ring" aria-hidden="true"></div><div class="empty-title">Connecting to the community server…</div><div class="text-sm">Check your internet connection. The app reconnects by itself.</div></div>`;
  // Try again on its own: when the connection comes back, or every few seconds.
  const retry = ()=>{ try{ sessionStorage.setItem('mg-nosplash','1') }catch{} location.reload() };
  addEventListener('online', retry, {once:true});
  setTimeout(()=>{ if(navigator.onLine !== false) retry() }, 6000);
}

/* Deep links: #t=<tournament id>, #halloffame, #players, #leaderboard, #tournaments, #admin */
let hashRouted = false;
function applyHashRoute(){
  if(hashRouted) return; hashRouted = true;
  window.__splashDrawn = true;
  if(!window.__splashUp) playEnter();
  routeTo(location.hash);
}
function routeTo(hash){
  const h = String(hash||'').replace(/^#/, '');
  if(!h || /access_token|type=|error=/.test(h)) { if(h) history.replaceState(null, '', location.pathname); return }
  const m = h.match(/^t=([A-Za-z0-9_\-.~:@+]{1,120})$/);
  if(m && STORE.tournaments.some(t=>t.id===m[1])){
    navigate('tournament-detail', m[1]);
    // After an automatic update, reopen the tab the person was on.
    try{ const r = JSON.parse(sessionStorage.getItem('mg-resume') || 'null'); sessionStorage.removeItem('mg-resume');
      if(r && r.tid===m[1] && r.tab && r.tab!==currentTab && availableTabs(STORE.tournaments.find(t=>t.id===m[1])).some(x=>x[0]===r.tab)) switchTab(r.tab) }catch{}
  }
  else if(/^p=/.test(h) && STORE.players.some(p=>p.id===h.slice(2))) navigate('player', h.slice(2));
  else if(['halloffame','players','leaderboard','tournaments','admin','dashboard','h2h'].includes(h)) navigate(h);
  else if(h==='reset') navigate('admin');
  history.replaceState(null, '', location.pathname);
}
window.addEventListener('hashchange', ()=>{ if(STORE.loaded && STORE.loaded.players && STORE.loaded.tournaments) routeTo(location.hash) });
if('serviceWorker' in navigator) navigator.serviceWorker.addEventListener('message', e=>{ if(e.data && e.data.type==='open' && e.data.url){ try{ routeTo(new URL(e.data.url, location.origin).hash) }catch{} } });

function updateModeNote(){
  const el = document.getElementById('modeNote');
  if(!el) return;
  if(STORE.mode==='shared') el.textContent = isAdmin() ? 'Live · signed in as organiser' : 'Live · results update automatically';
  else el.textContent = STORE.offlineInViewer ? 'Offline copy · saved in this browser only' : 'Saved in this browser';
}

function renderLoading(){ renderSkeleton() }

/* =========================
   MOBILE SIDEBAR
   ========================= */
/* Phone menu: a panel that slides in from the right, next to the menu button. */
function toggleSidebar(force){
  const sb = document.getElementById('sidebar'), ov = document.getElementById('mobileOverlay');
  const open = typeof force==='boolean' ? force : !sb.classList.contains('open');
  sb.classList.toggle('open', open); ov.classList.toggle('show', open);
  document.documentElement.classList.toggle('menu-open', open);
  document.querySelectorAll('.menu-btn').forEach(b=>b.setAttribute('aria-expanded', open));
  if(open) setTimeout(()=>sb.querySelector('.sb-close')?.focus({preventScroll:true}), 280);
}
document.addEventListener('keydown', e=>{ if(e.key==='Escape' && document.getElementById('sidebar')?.classList.contains('open')) toggleSidebar(false) });

/* =========================
   TOURNAMENT ENGINE
   ========================= */
function formatLabel(f){ return {group_knockout:'Group + Knockout', league:'League', single_elimination:'Single Elimination'}[f] || f }
function koLabel(k){ return k==='bo3' ? 'Best of 3' : k==='2leg' ? '2-Leg · Aggregate' : 'Single Match' }

function distributePlayersToGroups(playerCount, numGroups){
  if(numGroups < 1) numGroups = 1;
  if(playerCount < numGroups) numGroups = Math.max(1, playerCount);
  const base = Math.floor(playerCount/numGroups), rem = playerCount % numGroups;
  return Array.from({length:numGroups}, (_,i)=> i<rem ? base+1 : base);
}

function roundRobin(ids){
  const list = [...ids];
  if(list.length % 2) list.push(null);
  const n = list.length, rounds = [];
  for(let r=0; r<n-1; r++){
    const pairs = [];
    for(let i=0;i<n/2;i++){
      const a = list[i], b = list[n-1-i];
      if(a && b) pairs.push(r%2 ? [b,a] : [a,b]);
    }
    rounds.push(pairs);
    list.splice(1, 0, list.pop());
  }
  return rounds;
}

function buildFixtures(t){
  const fixtures = [];
  (t.groupData||[]).forEach(g=>{
    const ids = g.players.map(p=>p.playerId);
    const rounds = roundRobin(ids);
    rounds.forEach((pairs, ri)=>pairs.forEach(([a,b])=>fixtures.push({id:uid(), group:g.name, matchday:ri+1, team1:a, team2:b, score1:null, score2:null})));
    if(t.format==='league' && t.leagueRounds===2){
      rounds.forEach((pairs, ri)=>pairs.forEach(([a,b])=>fixtures.push({id:uid(), group:g.name, matchday:rounds.length+ri+1, team1:b, team2:a, score1:null, score2:null})));
    }
  });
  fixtures.sort((x,y)=> x.matchday-y.matchday || String(x.group).localeCompare(String(y.group)));
  return fixtures;
}

function computeStandings(t, g){
  const rows = {};
  g.players.forEach(p=>{ rows[p.playerId] = {playerId:p.playerId, played:0, wins:0, draws:0, losses:0, nr:0, gf:0, ga:0, points:0} });
  (t.fixtures||[]).forEach(f=>{
    if(f.group!==g.name || !hasScore(f.score1) || !hasScore(f.score2)) return;
    const a = rows[f.team1], b = rows[f.team2];
    if(!a || !b) return;
    // Not played by the deadline: counts as played, shown under NR (no result), no goals and no points.
    if(f.autoDraw){ a.played++; b.played++; a.nr++; b.nr++; return }
    a.played++; b.played++;
    a.gf += f.score1; a.ga += f.score2; b.gf += f.score2; b.ga += f.score1;
    if(f.score1 > f.score2){ a.wins++; a.points+=3; b.losses++ }
    else if(f.score2 > f.score1){ b.wins++; b.points+=3; a.losses++ }
    else { a.draws++; b.draws++; a.points++; b.points++ }
  });
  return Object.values(rows).sort((x,y)=> y.points-x.points || (y.gf-y.ga)-(x.gf-x.ga) || y.gf-x.gf || y.wins-x.wins);
}

function seedOrder(P){ let o=[1]; while(o.length<P){ const n=o.length*2; o=o.flatMap(s=>[s, n+1-s]) } return o }
function roundLabel(matches){ return matches===1 ? 'Final' : matches===2 ? 'Semi Finals' : matches===4 ? 'Quarter Finals' : `Round of ${matches*2}` }
/* Short match codes: RO16 M1, QF M2, SF M1, Final. */
function koRoundShort(name){ return name==='Final' ? 'Final' : name==='Semi Finals' ? 'SF' : name==='Quarter Finals' ? 'QF' : /^Round of (\d+)$/.test(name||'') ? 'RO'+RegExp.$1 : (name||'') }
function koCode(t, m){
  if(isThirdMatch(m)) return '3rd Place';
  if(frMode(t)==='vs'){ const i = (t.knockoutBracket?.[0]||[]).indexOf(m); return i>=0 ? `Tie ${i+1}` : 'Tie' }
  for(const round of t.knockoutBracket||[]){ const i = round.indexOf(m); if(i>=0){ const s = koRoundShort(round[0]?.round); return s==='Final' ? 'Final' : `${s} M${i+1}` } }
  return m.round || '';
}
/* The seeding tag of a first-round tie ("A1 vs B2"), when there is one. */
const koTag = m => m.label && !/^(Final|Third place|Winners advance|Match)$/.test(m.label) ? m.label : '';
function emptyMatch(){ return {id:uid(), team1:null, team2:null, score1:null, score2:null, leg2Score1:null, leg2Score2:null, games:null, pens:null, winner:null} }

const sameGroup = (a,b) => !!(a && b && a.group && a.group===b.group);

/* Keep every top seed where seeding put it; when a first-round tie pairs two players
   from the same group, swap the lower seed with another tie's lower seed, preferring
   one from the same finishing position and the closest seed number. */
function resolveGroupClashes(slots){
  const n = slots.length/2;
  for(let pass=0; pass<6; pass++){
    let changed = false;
    for(let k=0;k<n;k++){
      const top = slots[2*k], bot = slots[2*k+1];
      if(!sameGroup(top, bot)) continue;
      let best = -1, bestScore = -Infinity;
      for(let j=0;j<n;j++){
        if(j===k) continue;
        const t2 = slots[2*j], b2 = slots[2*j+1];
        if(!t2 || !b2) continue;
        if(sameGroup(top, b2) || sameGroup(t2, bot)) continue;
        const score = (b2.pos===bot.pos ? 1000 : 0) + (sameGroup(t2,b2) ? 100 : 0) - Math.abs((b2.seed||0)-(bot.seed||0));
        if(score > bestScore){ bestScore = score; best = j }
      }
      if(best>=0){ const tmp = slots[2*k+1]; slots[2*k+1] = slots[2*best+1]; slots[2*best+1] = tmp; changed = true }
    }
    if(!changed) break;
  }
  return slots;
}

/* seeds: [{playerId, tag, group?, pos?}] best first */
function buildBracket(seeds){
  seeds = seeds.map((s,i)=>({...s, seed:i+1}));
  const P = nextPow2(seeds.length), order = seedOrder(P);
  const slots = order.map(s=>seeds[s-1] || null);
  resolveGroupClashes(slots);
  const r1 = [];
  for(let i=0;i<P;i+=2){
    const a = slots[i], b = slots[i+1];
    const m = emptyMatch();
    m.team1 = a ? a.playerId : null;
    m.team2 = b ? b.playerId : null;
    if(!a || !b){ m.isBye = true; m.winner = m.team1 || m.team2; m.label = (a||b)?.tag ? `${(a||b).tag} · Bye` : 'Bye' }
    else m.label = a.tag && b.tag ? `${a.tag} vs ${b.tag}` : 'Match';
    r1.push(m);
  }
  const rounds = [r1];
  let count = r1.length;
  while(count > 1){ count /= 2; rounds.push(Array.from({length:count}, emptyMatch)) }
  rounds.forEach(r=>{ const l = roundLabel(r.length); r.forEach(m=>{ m.round = l; if(!m.label) m.label = l==='Final' ? 'Final' : 'Winners advance' }) });
  propagateBracket(rounds);
  return rounds;
}

/* Optional 3rd place match: played by the two semi-final losers, in the last round next to the Final,
   with the Final's format, rules and match settings. */
const THIRD = 'Third Place';
const isThirdMatch = m => !!m && m.round===THIRD;
/* Display name of a round: the last one reads "Final & 3rd Place" when it holds both matches. */
const roundTitle = (round, ri) => round?.some?.(isThirdMatch) ? 'Final & 3rd Place' : (round?.[0]?.round || `Round ${(ri||0)+1}`);
const loserOf = m => m && m.winner && m.team1 && m.team2 ? (m.winner===m.team1 ? m.team2 : m.team1) : null;
function thirdMatchOf(t){ return (t.knockoutBracket||[]).at(-1)?.find(isThirdMatch) || null }
/* Adds or removes the 3rd place match to match the tournament setting (never removes one that has scores). */
function ensureThirdMatch(t){
  const kb = t.knockoutBracket; if(!kb || kb.length<2) return;
  const last = kb.at(-1), i = last.findIndex(isThirdMatch);
  if(t.thirdPlaceMatch && i<0){ const m = emptyMatch(); m.round = THIRD; last.push(m) }
  if(!t.thirdPlaceMatch && i>=0){ const m = last[i]; if(!m.winner && !koLegsAny(m)) last.splice(i,1) }
  propagateBracket(kb);
}
const koLegsAny = m => [m.score1, m.score2, m.leg2Score1, m.leg2Score2].some(hasScore) || (Array.isArray(m.games) && m.games.some(g=>hasScore(g?.a)||hasScore(g?.b)));
function propagateBracket(rounds){
  for(let r=1; r<rounds.length; r++){
    rounds[r].forEach((m,i)=>{
      const prev = rounds[r-1];
      const a = isThirdMatch(m) ? loserOf(prev[0]) : prev[2*i]?.winner || null, b = isThirdMatch(m) ? loserOf(prev[1]) : prev[2*i+1]?.winner || null;
      if(m.team1!==a || m.team2!==b){
        m.team1 = a; m.team2 = b;
        m.score1 = m.score2 = m.leg2Score1 = m.leg2Score2 = null;
        m.games = null; m.pens = null; m.tb = null;
        m.winner = null;
      }
    });
  }
}

/* ---- Knockout results: legs / games / penalties ---- */
/* The Final can have its own match format (t.finalFormat); every other round uses t.knockoutFormat. */
function isFinalMatch(t, m){ return !!m && (m.round==='Final' || ((t.knockoutBracket||[]).length>1 && (t.knockoutBracket.at(-1)||[]).includes(m))) }
function koFmt(t, m){ return t.finalFormat && isFinalMatch(t, m) ? t.finalFormat : t.knockoutFormat }
function finalFmt(t){ return t.finalFormat || t.knockoutFormat }
/* "2-Leg · Aggregate", plus the Final's format when it is different. */
function koFmtLabel(t){ return t.finalFormat && t.finalFormat!==t.knockoutFormat ? `${koLabel(t.knockoutFormat)} · Final: ${koLabel(t.finalFormat)}` : koLabel(t.knockoutFormat) }
function koLegCount(fmt){ return fmt==='bo3' ? 3 : fmt==='2leg' ? 2 : 1 }
function koLegLabels(fmt){ return fmt==='bo3' ? ['G1','G2','G3'] : fmt==='2leg' ? ['L1','L2'] : [] }
function koTotalLabel(fmt){ return fmt==='bo3' ? 'Won' : fmt==='2leg' ? 'Agg' : 'Score' }
/* Every match played in the app: group/league games with a real result, plus each knockout leg, game and tie-breaker that has a score. */
function matchesPlayedAll(){
  return STORE.tournaments.reduce((n,t)=>{
    n += (t.fixtures||[]).filter(realResult).length;
    (t.knockoutBracket||[]).flat().forEach(m=>{
      if(!m || m.isBye || !m.team1 || !m.team2) return;
      n += koLegs(t, m).filter(l=>hasScore(l[0]) && hasScore(l[1])).length;
      if(m.tb && hasScore(m.tb.a) && hasScore(m.tb.b)) n++;
    });
    return n;
  }, 0);
}
function koLegs(t, m){
  const fmt = koFmt(t, m);
  if(fmt==='bo3') return Array.isArray(m.games) ? [0,1,2].map(i=>[m.games[i]?.a ?? null, m.games[i]?.b ?? null]) : [[null,null],[null,null],[null,null]];
  if(fmt==='2leg') return [[m.score1, m.score2],[m.leg2Score1, m.leg2Score2]];
  return [[m.score1, m.score2]];
}
/* tb: [a, b] tie-breaker match scores when the tournament plays one for level 2-leg ties; undefined otherwise. */
function evalKO(fmt, legs, pens, tb){
  const r = {total:null, goals:null, complete:false, winner:null, level:false, byPens:false, byTb:false, needTb:false, tbLevel:false, played:0};
  const played = legs.filter(l=>hasScore(l[0]) && hasScore(l[1]));
  r.played = played.length;
  if(!played.length) return r;
  r.goals = [0,0]; played.forEach(l=>{ r.goals[0]+=l[0]; r.goals[1]+=l[1] });
  if(fmt==='bo3'){
    const w=[0,0], g=[0,0]; let used = 0;
    for(const l of played){ if(w[0]>=2 || w[1]>=2) break; used++; g[0]+=l[0]; g[1]+=l[1]; if(l[0]>l[1]) w[0]++; else if(l[1]>l[0]) w[1]++ }
    r.goals = g; r.played = used;
    r.total = w; r.complete = w[0]>=2 || w[1]>=2 || used>=3;
  } else { r.total = r.goals.slice(); r.complete = played.length >= koLegCount(fmt) }
  if(r.complete){
    if(r.total[0]!==r.total[1]) r.winner = r.total[0]>r.total[1] ? 0 : 1;
    else {
      r.level = true;
      if(Array.isArray(tb)){
        r.needTb = true;
        if(!(hasScore(tb[0]) && hasScore(tb[1]))) return r;
        if(tb[0]!==tb[1]){ r.winner = tb[0]>tb[1] ? 0 : 1; r.byTb = true; return r }
        r.tbLevel = true;
      }
      if(pens && hasScore(pens[0]) && hasScore(pens[1]) && pens[0]!==pens[1]){ r.winner = pens[0]>pens[1] ? 0 : 1; r.byPens = true }
    }
  }
  return r;
}
/* Two-leg ties that end level on aggregate go to a tie-breaker match when the knockout match settings say so. */
/* How a 2-leg tie that is level on aggregate is decided: 'MATCH' (tie-breaker match) or 'PENS'.
   Set in the Tie-breaker match section; older tournaments kept it in the knockout settings. */
function tbMode(t){ return t.rules?.tbMatch?.tiebreak || t.rules?.koMatch?.tiebreak || '' }
function koTieMatch(t, m){ return (m ? koFmt(t, m) : t.knockoutFormat)==='2leg' && tbMode(t)==='MATCH' }
function koResult(t, m){
  if(koFmt(t, m)==='bo3' && !Array.isArray(m.games) && hasScore(m.score1) && hasScore(m.score2)){
    // older saves stored only the series score
    return {total:[m.score1, m.score2], goals:null, complete:true, played:1, level:m.score1===m.score2, byPens:false, winner: m.winner===m.team1?0:m.winner===m.team2?1:null, legacy:true};
  }
  return evalKO(koFmt(t, m), koLegs(t,m), m.pens ? [m.pens.a, m.pens.b] : null, koTieMatch(t, m) ? [m.tb?.a ?? null, m.tb?.b ?? null] : undefined);
}
function matchTotals(t, m){ const r = koResult(t, m); return r.complete ? r.total : null }

function getQualifiers(t){
  const q = [];
  (t.groupData||[]).forEach(g=>{
    computeStandings(t, g).slice(0, t.qualifyPerGroup||1).forEach((row,i)=>q.push({...row, group:g.name, pos:i+1}));
  });
  return q;
}

/* =========================
   FACEBOOK-SIZE EXPORTS (1080 × 1350, portrait 4:5)
   Each export has its own layout with large text for phone screens. Pages are always exactly
   1080 × 1350; anything taller is scaled to fit so the size never changes.
   ========================= */
const EXPORT_CTX = {};
const FB = {w:1080, h:1350};
/* Sizes every page of a Facebook export. Fixed designs (.fbp.fx) are laid out at their designed size;
   lists get one text size for every page, and the spare height becomes air in their rows. */
function fbLayout(built){
  const fixed = b => !!b.sheet.querySelector('.fbp.fx');
  const flow = built.filter(b=>!fixed(b));
  built.filter(fixed).forEach(b=>fbSetZ(b.sheet, 1, false));
  if(flow.length){
    const zs = flow.map(b=>fbBestZ(b.sheet));
    if(EXPORT_CTX.zPerPage) flow.forEach((b,i)=>fbSetZ(b.sheet, zs[i], true));
    else { const z = Math.min(...zs); flow.forEach(b=>fbSetZ(b.sheet, z, true)) }
    flow.forEach(b=>fbFill(b.sheet, flow.length===1 || EXPORT_CTX.zPerPage));
  }
}
async function renderFbSheets(pages, width, base, format, ready){
  const pdfReady = format==='pdf' ? ensureJsPDF() : null;
  if(typeof html2canvas !== 'function'){ toast('Preparing export…'); await ready }
  if(typeof html2canvas !== 'function'){ toast('Export is unavailable right now. Check your connection and try again.', true); return }
  if(pdfReady && !(await pdfReady)){ toast('PDF export is unavailable right now. Check your connection and try again.', true); return }
  toast(pages.length>1 ? `Generating ${pages.length} Facebook images…` : 'Generating Facebook image…');
  const designed = EXPORT_CTX.fb || pages.every(h=>/class="fbp[\s"]/.test(String(h)));
  const built = pages.map(html=>buildSheet(html, designed ? FB.w : width));
  if(designed) built.forEach(b=>b.sheet.classList.add('fb'));
  const S = 2, FW = FB.w*S, FH = FB.h*S;
  try{
    for(const b of built) await sheetReady(b.sheet);
    if(designed) built.forEach(b=>pzFitTitle(b.sheet));
    // One text size for every page of this export: the largest that lets every page fit.
    // Lists keep one text size on every page; mixed pages (rules, stats) each fill their own page.
    if(designed) fbLayout(built);
    // One page at a time: draw it, turn it into a file, then free its canvases before the next page.
    // Phones (iPhones above all) have a hard cap on canvas memory; holding every page at once broke big exports.
    const name = `${base}_facebook`, files = [];
    let pdf = null;
    for(let i=0;i<built.length;i++){
      const sh = built[i].sheet;
      if(built.length>1) toast(`Generating image ${i+1} of ${built.length}…`);
      const W = Math.ceil(sh.scrollWidth), H = Math.ceil(sh.scrollHeight);
      if(designed && H > FB.h + 2) console.warn('fb export taller than 1350, scaled to fit:', base, i+1, H);
      const out = await drawFbPage(sh, W, H, designed);
      if(format==='pdf'){
        const w = FB.w, h = Math.round(out.height/out.__s);
        if(!pdf) pdf = new window.jspdf.jsPDF({orientation:h > w ? 'portrait' : 'landscape', unit:'px', format:[w, h], hotfixes:['px_scaling'], compress:true});
        else pdf.addPage([w, h], h > w ? 'portrait' : 'landscape');
        pdf.addImage(out.toDataURL('image/jpeg', 0.92), 'JPEG', 0, 0, w, h, undefined, 'FAST');
      } else {
        files.push({name:`${built.length>1 ? `${name}_${i+1}` : name}.png`, blob: await canvasBlob(out)});
      }
      freeCanvas(out);
      built[i].host.remove();
      await new Promise(r=>setTimeout(r, 0));
    }
    if(format==='pdf') await deliverFiles([{name:`${name}.pdf`, blob:pdf.output('blob')}]);
    else await deliverFiles(files);
  }catch(e){ console.error('export', e); toast(exportErrorText(e), true) }
  finally{ built.forEach(b=>b.host.remove()); EXPORT_CTX.zPerPage = false; EXPORT_CTX.zMax = 0; EXPORT_CTX.zMin = 0 }
}
/* Posters always use the light page colour, whatever theme the app is in. */
const PZ_BG = '#EEF2F8';
/* Draws one page at 2× (2160 × 2700). If the phone refuses a canvas that big, it tries again at 1.5×. */
async function drawFbPage(sh, W, H, designed){
  for(const S of [2, 1.5]){
    let c = null;
    try{
      c = await sheetCanvas(sh, W, H, S, designed ? PZ_BG : null);
      if(!c || !c.width || !c.height) throw new Error('blank canvas');
      const FW = Math.round(FB.w*S), FH = Math.round(FB.h*S);
      const k = Math.min(FW/c.width, FH/c.height), dw = c.width*k, dh = c.height*k;
      const out = document.createElement('canvas'); out.width = FW; out.height = FH; out.__s = S;
      const g = out.getContext('2d'); if(!g) throw new Error('no 2d context');
      g.fillStyle = designed ? PZ_BG : exportBg(); g.fillRect(0,0,FW,FH);
      g.imageSmoothingQuality = 'high';
      g.drawImage(c, (FW-dw)/2, designed ? 0 : (FH-dh)/2, dw, dh);
      freeCanvas(c);
      return out;
    }catch(e){ if(c) freeCanvas(c); if(S===1.5) throw e; console.warn('export: retrying smaller', e) }
  }
}
/* Gives a canvas's memory back straight away (Safari otherwise keeps it until garbage collection). */
function freeCanvas(c){ try{ c.width = 0; c.height = 0 }catch{} }
/* PNG file from a canvas. Safari sometimes hands back null from toBlob; then go through a data URL. */
async function canvasBlob(c){
  const b = await new Promise(res=>{ try{ c.toBlob(res, 'image/png') }catch{ res(null) } });
  if(b) return b;
  const url = c.toDataURL('image/png'); if(!url || url.length < 100) throw new Error('empty image');
  const bin = atob(url.split(',')[1]), arr = new Uint8Array(bin.length);
  for(let i=0;i<bin.length;i++) arr[i] = bin.charCodeAt(i);
  return new Blob([arr], {type:'image/png'});
}
function exportErrorText(e){
  const m = String(e && (e.message || e.name) || '');
  if(/secur|taint|cross/i.test(m)) return 'Export failed: a picture could not be loaded. Check your connection and try again.';
  if(/memory|canvas|blank|context|empty/i.test(m)) return 'Export failed: not enough memory on this phone. Close other apps and try again.';
  return 'Export failed. Check your connection and try again.';
}
/* The banner title stays on one line: long names step down in size, and only wrap below 42 px. */
function pzFitTitle(sheet){
  const h = sheet.querySelector('.pz-title'); if(!h) return;
  let fs = parseFloat(getComputedStyle(h).fontSize);
  h.style.whiteSpace = 'nowrap';
  while(h.scrollWidth > h.clientWidth + 1 && fs > 42){ fs -= 2; h.style.fontSize = fs+'px' }
  if(h.scrollWidth > h.clientWidth + 1) h.style.whiteSpace = 'normal';
  // The detail line also stays on one line when it can (down to 18 px).
  const m = sheet.querySelector('.pz-meta'); if(!m) return;
  let ms = parseFloat(getComputedStyle(m).fontSize);
  m.style.whiteSpace = 'nowrap';
  while(m.scrollWidth > m.clientWidth + 1 && ms > 18){ ms -= 1; m.style.fontSize = ms+'px' }
  if(m.scrollWidth > m.clientWidth + 1) m.style.whiteSpace = 'normal';
}
/* Height a Facebook page would have, measured off-screen. */
const FB_Z = {min:0.72, max:1.2};   // posters keep a calm, designed type size; space goes to air, not to bigger text
function fbSetZ(sheet, z, measuring){ const p = sheet.querySelector('.fbp'); if(!p) return; p.style.setProperty('--z', z.toFixed(3)); p.style.minHeight = measuring ? '0' : '' }
function fbFits(sheet, z){ fbSetZ(sheet, z, true); return sheet.scrollHeight <= FB.h && [...sheet.querySelectorAll('.fb-card')].every(c=>c.scrollWidth <= c.clientWidth + 1) && [...sheet.querySelectorAll('.fbk-row .nm, .fbt-lb .lb-nm')].every(n=>n.scrollWidth <= n.clientWidth && n.scrollHeight <= n.clientHeight + 1) && [...sheet.querySelectorAll('.fbt td.nm')].every(n=>n.scrollWidth <= n.clientWidth) && [...sheet.querySelectorAll('.ftm-nm')].every(n=>n.scrollWidth <= n.clientWidth + 1) }
/* Largest text size (within limits) at which this page's content fits 1080 × 1350. */
function fbBestZ(sheet){
  if(!sheet.querySelector('.fbp')) return 1;
  const max = EXPORT_CTX.zMax || FB_Z.max, min = EXPORT_CTX.zMin || FB_Z.min;
  const search = ok => { if(ok(max)) return max; if(!ok(min)) return min; let lo = min, hi = max; for(let k=0;k<9;k++){ const mid = (lo+hi)/2; if(ok(mid)) lo = mid; else hi = mid } return lo };
  const loose = search(z=>fbFits(sheet, z));
  // Names and match headers on one line look tidier: use that size when it is still a normal text size.
  if(!sheet.querySelector('.fbk-row .nm, .fbk-h .cd')) return loose;
  const strict = search(z=>fbFits(sheet, z) && fbOneLine(sheet));
  return strict >= Math.min(1, loose) ? strict : loose;
}
const fbIsWrapped = n => { const cs = getComputedStyle(n), fs = parseFloat(cs.fontSize), lh = parseFloat(cs.lineHeight) || fs*1.2; return n.scrollHeight > lh*1.45 + 2 };
const FB_NAMES = '.fbk-row .nm, .fbk-h .cd, .fb-champ b, .fpo-team b, .fbt-lb .lb-nm';
function fbOneLine(sheet){ return ![...sheet.querySelectorAll('.fbk-row .nm, .fbk-h .cd')].some(fbIsWrapped) }
function fbWrapped(sheet){ return [...sheet.querySelectorAll(FB_NAMES)].filter(fbIsWrapped).length }
/* Spreads a page's spare height over its repeated rows (table rows, fixture rows, list items...) so the
   content fills the 1350 px post evenly instead of leaving an empty band. Rows grow by at most 90%. */
function fbFill(sheet, grow=true){
  const body = sheet.querySelector('.fbp .fb-body'); if(!body) return;
  // A short single page first grows its own text a little, up to 30%.
  if(grow && FB.h - sheet.scrollHeight > FB.h*0.08){
    const z0 = fbZ(sheet), cap = Math.min(Math.max(EXPORT_CTX.zMax || FB_Z.max, z0), z0*1.3);
    const wrapped0 = fbWrapped(sheet);   // growing never pushes more names onto a second line
    const ok = z => fbFits(sheet, z) && fbWrapped(sheet) <= wrapped0;
    let lo = z0, hi = cap;
    if(ok(hi)) lo = hi; else for(let k=0;k<8;k++){ const mid = (lo+hi)/2; if(ok(mid)) lo = mid; else hi = mid }
    fbSetZ(sheet, lo, true);
  }
  const left = FB.h - sheet.scrollHeight;
  if(left < 6) { fbSetZ(sheet, fbZ(sheet), false); fbShrink(sheet); return }
  const OK = new Set(['block','flex','grid','table-row','list-item','inline-flex','inline-block']);
  const cand = [...body.querySelectorAll('*')].filter(el=>{
    if(!el.parentElement || el.offsetHeight < 14 || !OK.has(getComputedStyle(el).display)) return false;
    const kind = x => x.tagName + '|' + (x.classList[0] || '');   // winner/loser rows share their first class
    const key = kind(el), sib = [...el.parentElement.children].filter(x=>kind(x)===key);
    // Rows stack vertically; cells side by side on one line are not rows.
    return sib.length >= 2 && new Set(sib.map(x=>x.offsetTop)).size > 1;
  });
  const set = new Set(cand);
  const rows = cand.filter(el=>![...el.querySelectorAll('*')].some(d=>set.has(d)));
  if(!rows.length){ fbSetZ(sheet, fbZ(sheet), false); fbShrink(sheet); return }
  const kindOf = x => x.tagName + '|' + (x.classList[0] || '');
  const base = rows.map(el=>{ const cs = getComputedStyle(el); return {el, kind:kindOf(el), h:el.offsetHeight, tr:cs.display==='table-row', pt:parseFloat(cs.paddingTop)||0, pb:parseFloat(cs.paddingBottom)||0} });
  // Rows of the same kind get the same height (the tallest one's), so lists and side-by-side boxes line up.
  const tallest = {}; base.forEach(r=>{ tallest[r.kind] = Math.max(tallest[r.kind]||0, r.h) });
  let eq = true;
  const apply = f => base.forEach(r=>{ const add = (eq ? tallest[r.kind] : r.h)*(1+f) - r.h;
    if(r.tr) r.el.style.height = (r.h + add)+'px';
    else { r.el.style.paddingTop = (r.pt + add/2)+'px'; r.el.style.paddingBottom = (r.pb + add/2)+'px' } });
  let lo = 0, hi = 0.7;
  apply(0); if(sheet.scrollHeight > FB.h){ eq = false; apply(0) }
  apply(hi);
  if(sheet.scrollHeight > FB.h){ for(let k=0;k<10;k++){ const mid = (lo+hi)/2; apply(mid); if(sheet.scrollHeight <= FB.h) lo = mid; else hi = mid } apply(lo) } else lo = hi;
  fbSetZ(sheet, fbZ(sheet), false);
  fbShrink(sheet);
}
/* Single-line values in fixed-width tiles shrink until they fit instead of being cut off. */
function fbShrink(sheet){
  sheet.querySelectorAll('.fb-psum b, .ftm-h b, .fb-hof .end i').forEach(el=>{ let fs = parseFloat(getComputedStyle(el).fontSize), k = 0; while(el.scrollWidth > el.clientWidth + 1 && fs > 12 && k++ < 40){ fs -= 1; el.style.fontSize = fs+'px' } });
  // Matching labels (the two team names) keep one shared size.
  const tn = [...sheet.querySelectorAll('.ftm-h b')];
  if(tn.length > 1){ const min = Math.min(...tn.map(el=>parseFloat(getComputedStyle(el).fontSize))); tn.forEach(el=>{ el.style.fontSize = min+'px' }) }
}
const fbZ = sheet => parseFloat(sheet.querySelector('.fbp')?.style.getPropertyValue('--z')) || 1;
/* Height of a page at a given text size, measured off-screen. */
function fbMeasure(html, z=1){ const b = buildSheet(html, FB.w); b.sheet.classList.add('fb'); pzFitTitle(b.sheet); fbSetZ(b.sheet, z, true); const h = b.sheet.scrollHeight; b.host.remove(); return h }
/* Splits items into as few pages as fit at a comfortable text size, then evens them out. */
function fbPack(items, makePage, opts={}){
  const z = opts.z || 0.95;
  const groups = []; let cur = [];
  items.forEach(it=>{
    const trial = [...cur, it];
    if(cur.length && ((opts.max && cur.length >= opts.max) || fbMeasure(makePage(trial, 0, 9), z) > FB.h)){ groups.push(cur); cur = [it] } else cur = trial;
  });
  if(cur.length) groups.push(cur);
  let out = groups;
  if(opts.even && groups.length>1){ const per = Math.ceil(items.length/groups.length); out = chunk(items, per) }
  return out.map((set, i)=>makePage(set, i, out.length));
}
/* Poster frame shared by every Facebook export. The header is a navy banner: logo on the left, the community
   name, the tournament name (or what the image is, for community-wide posters), one detail line, the community
   mark on the right. Then the content, then a slim footer. */
function fbSheet(t, head, meta, body, i, n, cls){
  const logo = t && t.logo && isImgSrc(t.logo)
    ? `<span class="pz-logo"><img src="${esc(t.logo)}"${imgAttrs(t.logo)} alt=""></span>`
    : `<span class="pz-logo pz-logo-c">${communityMark(104)}</span>`;
  const title = t ? t.name : head;
  const sub = t ? `<b>${esc(head)}</b>${meta ? ` · ${meta}` : ''}` : meta;
  return `<div class="fbp pz${cls ? ' '+cls : ''}">
    <header class="pz-head">
      ${logo}
      <div class="pz-txt">
        <div class="pz-kicker">${esc(commFull().toUpperCase())}</div>
        <h1 class="pz-title">${esc(title)}</h1>
        ${sub ? `<div class="pz-meta">${sub}</div>` : ''}
      </div>
      ${t ? `<span class="pz-mark">${communityMark(64)}</span>` : ''}
    </header>
    <div class="fb-body">${body}</div>
    <footer class="pz-foot">${SOCIALS.map(x=>`<span class="pz-soc">${x.icon}${esc(x.handle)}</span>`).join('')}<span class="pz-page">${n>1 ? `${i} / ${n}` : ''}</span></footer>
  </div>`;
}
const fbPageLabel = (i, n) => n>1 ? ` · ${i+1}/${n}` : '';
const fbDone = f => hasScore(f.score1) && hasScore(f.score2);
const fbPos = (n, q) => `<span class="fb-pos ${q?'q':''}">${n}</span>`;

function fbStandings(t){
  const isLeague = t.format==='league', q = isLeague ? 1 : t.qualifyPerGroup;
  const cur = isLeague ? '*' : (currentGroup(t) || '*');
  const groups = (t.groupData || []).filter(g=>cur==='*' || g.name===cur);
  if(!groups.length){ toast('No standings to export yet', true); return }
  // The group stage is final once its deadline has passed, every match is played, or the knockouts are drawn.
  const groupFx = (t.fixtures||[]).filter(f=>isLeague || f.group);
  const final = !!(t.status==='completed' || t.deadlineProcessed || t.knockoutDrawn
    || (t.groupDeadline && deadlineMsOf(t.groupDeadline) <= Date.now())
    || (groupFx.length && groupFx.every(f=>hasScore(f.score1) && hasScore(f.score2))));
  const dl = t.groupDeadline && !final ? `<div class="fb-note">${ICON.calendar}<span>${isLeague?'League':'Group stage'} deadline <b>${fmtDateTime(t.groupDeadline)}</b> · unplayed matches count as 0-0</span></div>` : '';
  const hasNR = (t.fixtures||[]).some(f=>f.autoDraw);
  // Qualifying places are highlighted all through the stage; the Q mark is only added once the stage is over.
  const chip = qq => !qq || !final ? '' : isLeague ? '<span class="fb-q done">Champion</span>' : '<span class="fb-q">Q</span>';
  const legend = isLeague
    ? (final ? '<span class="fb-q done">Champion</span> League winner' : 'Highlighted: top of the table so far')
    : final ? `<span class="fb-q">Q</span> Qualified for the knockouts (top ${q})` : `Highlighted: current qualifying places · top ${q} go through`;
  const page = (g, rows, i, n) => fbSheet(t, isLeague ? 'League table' : `Group ${g.name}`, `${final ? 'Final standings' : 'Standings'}${updatedAtOf(t) ? ` · updated ${fmtShort(updatedAtOf(t))}` : ''}${fbPageLabel(i, n)}`, `${dl}<div class="fb-card">
      <table class="fbt fbt-st"><thead><tr><th>#</th><th class="l">Player</th><th>P</th><th>W</th><th>D</th><th>L</th>${hasNR?'<th>NR</th>':''}<th>GF</th><th>GA</th><th>GD</th><th class="pts">Pts</th></tr></thead><tbody>
      ${rows.map(r=>{ const gd = r.gf-r.ga, qq = r.pos<=q, cut = qq && r.pos===q && r.pos<r.total; const p = STORE.players.find(x=>x.id===r.playerId) || {name:playerName(r.playerId)};
        return `<tr class="${qq?'q':'out'} ${cut?'cut':''}"><td>${fbPos(r.pos, qq)}</td><td class="l nm"><span class="fb-who">${renderAvatar(p, 46)}<b>${esc(p.name)}</b>${chip(qq)}</span></td><td>${r.played}</td><td>${r.wins}</td><td>${r.draws}</td><td>${r.losses}</td>${hasNR?`<td class="muted">${r.nr||'<span class="dim">0</span>'}</td>`:''}<td>${r.gf}</td><td>${r.ga}</td><td class="muted">${gd>0?'+':''}${gd}</td><td class="pts"><b>${r.points}</b></td></tr>` }).join('')}
      </tbody></table></div>
      <div class="fb-legend inline">${legend} · <span style="white-space:nowrap">GA = goals conceded</span>${hasNR ? ' · <span style="white-space:nowrap">NR = no result (not played, 0 pts)</span>' : ''}</div>`, 1, 1);
  // One page per group (a long league table continues on a second page).
  const pages = [];
  groups.forEach(g=>{
    const all = computeStandings(t, g), rows = all.map((r,i)=>({...r, pos:i+1, total:all.length}));
    const sets = fbPack(rows, (set, i, n)=>page(g, set, i, n), {even:true});
    pages.push(...sets);
  });
  return renderSheets(fbRenumber(pages), FB.w, `${slug(t.name)}_standings`);
}

function fbFixtureRow(f){
  const done = fbDone(f), w1 = done && f.score1>f.score2, w2 = done && f.score2>f.score1;
  const np = done && f.autoDraw && EXPORT_CTX.scope !== 'pending';
  return `<div class="fbf"><span class="a ${w1?'w':''}">${esc(playerName(f.team1))}</span><span class="sc ${!done || EXPORT_CTX.scope==='pending' ? 'pending' : ''} ${np?'np':''}">${np ? 'NP' : done && EXPORT_CTX.scope!=='pending' ? `${f.score1} – ${f.score2}${f.forfeit?'<i class="ff">FF</i>':''}` : 'vs'}</span><span class="b ${w2?'w':''}">${esc(playerName(f.team2))}</span></div>`;
}
function fbFixtures(t){
  // "Not played" export: only matches without a real result (still to play, or recorded 0-0 at the deadline).
  const pendingOnly = EXPORT_CTX.scope === 'pending';
  const fx = (t.fixtures || []).filter(f=>!pendingOnly || !realResult(f)), isLeague = t.format==='league';
  const cur = isLeague ? '*' : (currentGroup(t) || '*');
  const blocks = (isLeague ? [{name:null, rows:fx}] : (t.groupData||[]).filter(g=>cur==='*' || g.name===cur).map(g=>({name:g.name, rows:fx.filter(f=>f.group===g.name)}))).filter(b=>b.rows.length);
  if(!blocks.length){ toast(pendingOnly ? 'Every match has been played' : 'No fixtures to export yet', true); return }
  const pages = [];
  blocks.forEach(b=>{
    // Pending export: one identical row per match (matchday inside the centre badge), so every row lines up.
    const items = pendingOnly
      ? [...b.rows].sort((x,y)=>(x.matchday||0)-(y.matchday||0)).map(f=>({md:f.matchday, rows:[f]}))
      : [...new Set(b.rows.map(f=>f.matchday))].sort((x,y)=>x-y).map(md=>({md, rows:b.rows.filter(f=>f.matchday===md)}));
    const page = (set, i, n) => {
      const mds = set.map(x=>x.md), label = mds.length>1 ? `Matchdays ${mds[0]}–${mds.at(-1)}` : `Matchday ${mds[0]}`;
      return fbSheet(t, pendingOnly ? 'Matches to play' : label, pendingOnly
          ? `${b.name ? `Group ${esc(b.name)} · ` : ''}${b.rows.length} match${b.rows.length>1?'es':''} left${t.groupDeadline ? ` · deadline <b>${fmtShort(t.groupDeadline)}</b>` : ''}`
          : `${b.name ? `Group ${esc(b.name)}` : 'League'}${t.groupDeadline ? ` · deadline ${fmtShort(t.groupDeadline)}` : ''}`,
        `<div class="fb-card ${pendingOnly?'fb-pend-list':''}">${pendingOnly
            ? set.map(x=>x.rows.map(f=>`<div class="fbf fbp-row"><span class="a">${esc(playerName(f.team1))}</span><span class="fbp-mid"><small>MD ${x.md}</small><b>VS</b></span><span class="b">${esc(playerName(f.team2))}</span></div>`).join('')).join('')
            : set.map(x=>`<div class="fb-md">Matchday ${x.md}</div>${x.rows.map(fbFixtureRow).join('')}`).join('')}</div>${!pendingOnly && set.some(x=>x.rows.some(f=>f.autoDraw)) ? '<div class="fb-legend small">NP = not played by the deadline · recorded 0–0, no points for either player</div>' : ''}`, i+1, n);
    };
    pages.push(...fbPack(items, page, {even:true, z:0.82}));
  });
  return renderSheets(fbRenumber(pages), FB.w, `${slug(t.name)}_${pendingOnly ? 'not_played' : 'fixtures'}`);
}
/* Page numbers across an export made of several packed groups. */
function fbRenumber(pages){ const n = pages.length; return pages.map((h, i)=>h.replace(/<span class="pz-page">[^<]*<\/span>/, `<span class="pz-page">${n>1 ? `${i+1} / ${n}` : ''}</span>`)) }

function fbTie(t, m){
  // Legs (or games) sit in columns on each player's row: name | L1 | L2 | AGG.
  const r = koResult(t, m), fmt = koFmt(t, m), legs = koLegs(t, m);
  const ok = v => v && hasScore(v[0]) && hasScore(v[1]);
  const tbv = m.tb && ok([m.tb.a, m.tb.b]) ? [m.tb.a, m.tb.b] : null, pp = m.pens && ok([m.pens.a, m.pens.b]) ? [m.pens.a, m.pens.b] : null;
  // Leg / game columns, then TB and P (penalties) when they were played; the total shows the deciding score in brackets.
  const legLabels = r.legacy ? [] : koLegLabels(fmt);
  const labels = legLabels.length ? [...legLabels, ...(tbv ? ['TB'] : []), ...(pp ? ['P'] : [])] : [];
  const cellsOf = labels.length ? [...legs.slice(0, legLabels.length), ...(tbv ? [tbv] : []), ...(pp ? [pp] : [])] : [];
  const dec = labels.length ? (r.byPens && pp ? pp : r.byTb && tbv ? tbv : null) : null;
  const multi = labels.length>0 && !m.isBye;
  const name = id => id ? esc(playerName(id)) : (m.isBye ? 'Bye' : 'TBD');
  const cols = multi ? ` style="--legs:${labels.length}${dec ? ';--totw:calc(130px*var(--z))' : ''}"` : '';
  const row = side => {
    const id = side ? m.team2 : m.team1;
    const cells = multi ? cellsOf.map((l, i)=>{ const v = l[side], o = l[1-side], has = hasScore(v) && hasScore(o), x = labels[i]==='TB' || labels[i]==='P'; return `<span class="lg ${x?'xc':''} ${has && v>o?'won':''} ${has?'':'na'}">${has ? v : '–'}</span>` }).join('') : '';
    const tot = m.isBye ? '' : r.total ? `${r.total[side]}${dec ? `<small class="dec ${dec[side]>dec[1-side]?'won':''}"><i>(</i>${dec[side]}<i>)</i></small>` : ''}` : '–';
    return `<div class="fbk-row ${multi?'legs':''} ${m.winner && m.winner===id?'w':''} ${!id?'tbd':''}"${cols}><span class="nm ${frDot(t, id) ? 'dotted' : ''}">${frDot(t, id)}${name(id)}</span>${cells}<span class="tot">${tot}</span></div>`;
  };
  const bits = [];
  if(!labels.length && tbv) bits.push(`Tie-breaker ${tbv[0]}–${tbv[1]}`);
  if(!labels.length && pp) bits.push(`Pens ${pp[0]}–${pp[1]}`);
  const head = `<div class="fbk-h ${multi?'legs':''}"${cols}><span class="cd">${esc(koCode(t, m))}${koTag(m) ? `<i>${esc(koTag(m))}</i>` : ''}</span>${multi ? labels.map(l=>`<span class="lh ${l==='TB'||l==='P'?'xh':''}">${l}</span>`).join('') + `<span class="lh tot">${koTotalLabel(fmt)}</span>` : ''}</div>`;
  return `<div class="fbk ${m.isBye?'bye':''}">${head}${row(0)}${row(1)}${bits.length?`<div class="fbk-note">${bits.join(' · ')}</div>`:''}</div>`;
}
/* Final / 3rd place exports: the two places side by side, winner first (Champion + Runner-up, or 3rd + 4th). */
const koLoser = m => m && m.winner ? (m.winner===m.team1 ? m.team2 : m.team1) : null;
function fbPlaces(list){
  return `<div class="fb-places">${list.filter(x=>x[3]).map(([tone, icon, label, pid])=>`<div class="fb-place ${tone}">${icon}<small>${label}</small><b>${esc(playerName(pid))}</b></div>`).join('')}</div>`;
}
/* The last round can be exported whole, or just the Final ('final') or just the 3rd place match ('third'). */
const ONLY_TITLE = {final:'Final', third:'3rd Place Match'};
function roundPart(round, only){ return only==='final' ? round.filter(m=>!isThirdMatch(m)) : only==='third' ? round.filter(isThirdMatch) : round }
function fbBracketPages(t, rounds, only){
  const final = t.knockoutBracket.at(-1)?.[0];
  // Each round is a block (split into 8-tie parts when large); blocks share pages when they fit.
  const blocks = [];
  rounds.forEach(ri=>{
    const full = t.knockoutBracket[ri], round = roundPart(full, only), title = ONLY_TITLE[only] || roundTitle(full, ri), dl = (t.rules?.roundDeadlines||{})[full[0]?.round];
    const ties = round.filter(m=>!m.isBye || m.team1 || m.team2);
    chunk(ties, 8).forEach((set, k, all)=>blocks.push({title, dl, set, part: all.length>1 ? ` (${k+1}/${all.length})` : '', isFinal: ri===t.knockoutBracket.length-1}));
  });
  const blockHTML = (x, stack, solo) => `<div class="fb-round">${solo && !(x.dl && !isFriendly(t)) && !x.part ? '' : `<div class="fb-round-h"><b>${solo ? '' : esc(x.title)}${x.part}</b>${x.dl && !isFriendly(t)?`<span>Deadline ${fmtShort(x.dl)}</span>`:''}</div>`}
    <div class="fb-ties ${x.set.length===1?'one':''} ${stack ? 'stack' : ''}">${x.set.map(m=>fbTie(t, m)).join('')}</div>
    ${x.isFinal && only!=='third' && final?.winner && frMode(t)!=='vs' ? fbPlaces([['gold', ICON.cup, 'Champion', final.winner], ['silver', medalHTML('silver','2',56), 'Runner-up', koLoser(final)]]) : ''}
    ${x.isFinal && only==='third' && thirdMatchOf(t)?.winner ? fbPlaces([['bronze', medalHTML('bronze','3',56), 'Third place', thirdMatchOf(t).winner], ['plain', '<span class="fb-p4">4</span>', 'Fourth place', koLoser(thirdMatchOf(t))]]) : ''}</div>`;
  const board = frMode(t)==='vs' ? frBoardHTML(t, true) : isFriendly(t) ? frLegendHTML(t) : '';
  const page = (set, i, n) => fbSheet(t, set.map(x=>x.title).filter((v,k,a)=>a.indexOf(v)===k).join(' & '), `${set.length===1 && set[0].isFinal ? koLabel(finalFmt(t)) : set.every(x=>!x.isFinal) ? koLabel(t.knockoutFormat) : koFmtLabel(t)}`, (i===0 ? board : '') + set.map(x=>blockHTML(x, set.reduce((k, y)=>k + y.set.length, 0) <= 4, set.length===1)).join(''), i+1, n);
  return fbPack(blocks, page);
}
function fbBracket(t, rounds){
  if(!t.knockoutBracket?.length){ toast('No bracket to export yet', true); return }
  if(!rounds && EXPORT_CTX.scope!=='rounds' && bcRounds(t)) return fbBracketChart(t);
  EXPORT_CTX.zMax = 1.25;
  return renderSheets(fbBracketPages(t, t.knockoutBracket.map((_,i)=>i)), FB.w, `${slug(t.name)}_bracket`);
}
function fbRound(tid, ri, only){
  const t = STORE.tournaments.find(x=>x.id===tid);
  if(!t?.knockoutBracket?.[ri]){ toast('Round not found', true); return }
  if(only && !roundPart(t.knockoutBracket[ri], only).length){ toast('Match not found', true); return }
  EXPORT_CTX.zMax = 1.6;   // a single tie (the Final) may be set larger
  return renderSheets(fbBracketPages(t, [ri], only), FB.w, `${slug(t.name)}_${slug(ONLY_TITLE[only] || roundTitle(t.knockoutBracket[ri], ri))}`);
}

function fbParticipants(tid){
  const t = STORE.tournaments.find(x=>x.id===tid), regs = t.registrations || [];
  if(!regs.length){ toast('No players registered yet', true); return }
  const groupOf = {}; (t.groupData||[]).forEach(g=>g.players.forEach(p=>{ groupOf[p.playerId] = g.name }));
  const list = regs.map((r,i)=>({n:i+1, p: STORE.players.find(x=>x.id===r.playerId) || {name:'Unknown player'}, g: groupOf[r.playerId]}));
  const page = (part, i, n) => fbSheet(t, 'Players', `${regs.length} registered`,
    `<div class="fb-people">${part.map(x=>`<div class="fb-person"><span class="n">${x.n}</span>${renderAvatar(x.p, 50)}<b>${esc(x.p.name)}</b>${x.g && t.format==='group_knockout' ? `<i>Group ${esc(x.g)}</i>` : ''}</div>`).join('')}</div>`, i+1, n);
  return renderSheets(fbPack(list, page, {even:true}), FB.w, `${slug(t.name)}_players`);
}

function fbLeaderboard(){
  const ranked = rankPlayers(calculateAllStats());
  const moves = rankMoves(ranked); ranked.forEach(x=>{ x.move = moves[x.p.id] || 0 });
  const top10 = EXPORT_CTX.scope === 'top10';
  // Top 10 keeps everyone tied on 10th place.
  const all = top10 ? ranked.filter(x=>x.rank<=10) : ranked;
  const page = (part, i, n) => fbSheet(null, top10 ? 'Top 10' : 'Leaderboard', `Community ranking${moves.__newest ? ` · updated ${fmtShort(moves.__newest)}` : ''}`,
    `<div class="fb-card"><table class="fbt fbt-lb"><colgroup><col class="c-rk"><col><col class="c-n"><col class="c-n"><col class="c-n"><col class="c-n"><col class="c-n"><col class="c-n"><col class="c-pts"></colgroup><thead><tr><th>#</th><th class="l">Player</th><th>P</th><th>W</th><th>D</th><th>L</th><th>GD</th><th><img class="i-th" src="data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20width%3D%2248%22%20height%3D%2248%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%23D9A21F%22%20stroke-width%3D%221.9%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22M7.5%204.5h9v4.5a4.5%204.5%200%200%201-9%200z%22/%3E%3Cpath%20d%3D%22M7.5%206.5H5a2.5%202.5%200%200%200%202.6%203.5M16.5%206.5H19a2.5%202.5%200%200%201-2.6%203.5M12%2013.5v3.5M8.5%2020h7M9.5%2017h5%22/%3E%3C/svg%3E" alt="Titles"></th><th class="pts">PTS</th></tr></thead><tbody>
      ${part.map(x=>{ const gd = x.s.gf-x.s.ga, pod = x.rank<=3 && x.s.pts>0; return `<tr class="${pod?'top p'+x.rank:''}"><td>${rankMark(x)}</td><td class="l nm"><span class="lb-cell">${renderAvatar(x.p, 46)}<span class="lb-nm">${esc(x.p.name)}</span>${moveBadge(x.move)}</span></td><td>${x.s.matches}</td><td>${x.s.wins}</td><td>${x.s.draws}</td><td>${x.s.losses}</td><td class="muted">${gd>0?'+':gd<0?'−':''}${Math.abs(gd)}</td><td>${x.s.tourneyWins ? `<span class="fb-title">${x.s.tourneyWins}</span>` : '<span class="dim">–</span>'}</td><td class="pts"><span class="fb-pts ${String(x.s.pts).length>3?'long':''}">${x.s.pts}</span></td></tr>` }).join('')}
    </tbody></table></div>
    <div class="pz-key"><div class="pz-key-pts"><span><b>3</b>Win</span><span><b>1</b>Draw</span><span><b>0</b>Loss</span><span><b>+10</b>Champion</span></div>
      <p>Equal points share the position${Object.keys(moves).length>2 ? ' · arrows show places moved since the last results' : ''}</p></div>`, i+1, n);
  // At most 15 players a page, so every name and number stays large.
  return renderSheets(fbPack(all, page, {even:true, z:0.85, max:15}), FB.w, top10 ? 'milandhoo_top10' : 'milandhoo_leaderboard');
}

/* Hall of Fame posters. Each tournament is one white card: its name, organiser and month on the left,
   the placings (medal, picture, name) on the right, so every name lines up down the page. Years divide the list. */
const FH_LABEL = {champion:['Title','Titles'], runner_up:['Runner-up','Runner-ups'], third:['Third place','Third places'], award:['Award','Awards']};
const FH_ORDER = {champion:0, runner_up:1, third:2, award:3};
function fhKind(h){ return HOF_TYPES[h.type] ? h.type : 'award' }
/* Organiser tag: MG for our tournaments, the organiser in capitals for national ones, FRIENDLY for friendlies. */
function fhOrg(h){
  if(hofIsFriendly(h)) return {cls:'fr', text:'FRIENDLY'};
  return hofSideOf(h)==='other' ? {cls:'nat', text:String(h.organizerName || 'National').trim().toUpperCase()} : {cls:'mg', text:'MG'};
}
function fhSummary(list){
  const c = {champion:0, runner_up:0, third:0, award:0}; list.forEach(h=>{ c[fhKind(h)]++ });
  const ks = Object.keys(c).filter(k=>c[k]);
  return ks.length ? `<div class="fh-sum" style="--n:${ks.length}">${ks.map(k=>`<div>${hofBadge({type:k})}<div class="fh-n"><b>${c[k]}</b><em>${FH_LABEL[k][c[k]===1?0:1]}</em></div></div>`).join('')}</div>` : '';
}
/* One entry per tournament (and year), with its placings in order: champion, runner-up, third place. */
function fhEvents(list){
  const map = new Map(), out = [];
  list.forEach(h=>{
    const k = (h.sourceId || 'n:'+String(h.tournament || hofTitle(h)).trim().toLowerCase()) + '|' + hofYearOf(h);
    let e = map.get(k); if(!e){ e = {h, items:[], y: hofYearOf(h) || 'Undated'}; map.set(k, e); out.push(e) }
    e.items.push(h);
  });
  out.forEach(e=>e.items.sort((a,b)=>FH_ORDER[fhKind(a)] - FH_ORDER[fhKind(b)]));
  return out;
}
// opts.tags: show the organiser tag; opts.player: one player's export (the result instead of the names).
function fhCard(e, opts){
  const h = e.h, org = fhOrg(h);
  const places = opts.player
    ? e.items.map(x=>`<div class="ht-p res">${hofBadge(x)}<b>${esc(x.type==='award' ? hofTitle(x) : HOF_TYPES[x.type]?.label || 'Achievement')}</b></div>`).join('')
    : e.items.map(x=>`<div class="ht-p">${hofBadge(x)}${hofAvatar(x, 52)}<b>${esc(hofPlayer(x).name)}</b></div>`).join('');
  return `<div class="ht"><div class="ht-info"><b class="ht-name">${esc(h.tournament || hofTitle(h))}</b><div class="ht-tags">${opts.tags ? `<span class="ht-org ${org.cls}">${esc(org.text)}</span>` : ''}<span class="ht-date">${esc(hofDate(h) || 'Undated')}</span></div></div><div class="ht-places">${places}</div></div>`;
}
function fhYearHead(y, n){ return `<div class="ht-year"><b>${esc(y)}</b><i></i><span>${n} achievement${n===1?'':'s'}</span></div>` }
/* A page of tournament cards with a year heading wherever the year changes (and at the top of every page). */
function fhCards(events, all, opts){
  const per = {}; all.forEach(h=>{ const y = hofYearOf(h) || 'Undated'; per[y] = (per[y]||0) + 1 });
  let y = null;
  return events.map(e=>{ const head = e.y!==y ? fhYearHead(e.y, per[e.y]) : ''; y = e.y; return head + fhCard(e, opts) }).join('');
}
const fhKey = () => `<div class="pz-hofkey">${HOF_KEY_HTML()}</div>`;
/* Hall of Fame posters (MG, National, MG + National; all time or one year) are one table:
   Tournament | Champion | Runner-up | Third place. Every row has the same columns, so names line up
   down the page; a column only appears when someone holds that place. Years divide the all-time list. */
const HFT_COL = {champion:'Champion', runner_up:'Runner-up', third:'Third place'};
const hftCol = h => fhKind(h)==='award' ? 'champion' : fhKind(h);
function hofSel(sel){
  sel = sel || {};
  const side = sel.side || (hofFilter.org==='other' ? 'other' : 'ours'), year = sel.year && sel.year!=='all' ? String(sel.year) : '';
  const list = hofAll().filter(h=>!h.live && (side==='both' || hofSideOf(h)===side) && (!year || hofYearOf(h)===year));
  return {side, year, list};
}
const hofSideTitle = side => side==='both' ? 'Hall of Fame' : side==='other' ? 'National Achievements' : 'MG Hall of Fame';
/* Hall of Fame posters: one tile per tournament, every tile the same size and laid out the same way:
   the tournament on top, the champion large in the middle, runner-up and third place along the bottom,
   each with the place written out. The grid is chosen from the number of tournaments on the page
   (2 × 2, 2 × 3, 3 × 3, 3 × 4, 4 × 4 ...) and a short last row is centred, so every page is symmetric. */
const HC_PLACE = {champion:'Champion', runner_up:'Runner-up', third:'Third place'};
/* Picks the grid that gives the biggest text: tall tiles (picture above the name) or wide tiles
   (picture beside it), 1 to 5 columns. */
function hofGrid(n, W, H, GAP){
  let best = null;
  for(let cols=1; cols<=5; cols++){
    const rows = Math.ceil(n/cols); if(cols>1 && Math.ceil(n/(cols-1))===rows) continue;
    const tw = (W - GAP*(cols-1))/cols, th0 = (H - GAP*(rows-1))/rows;
    for(const mode of ['v','h']){
      const th = mode==="v" ? Math.min(th0, tw*1.6) : Math.min(th0, tw*0.6);
      const sc = mode==='v' ? Math.min(tw/300, th/320) : Math.min(tw/470, th/190);
      if(!best || sc > best.sc + 0.001) best = {cols, rows, tw, th, mode, sc};
    }
  }
  best.sc = Math.max(0.6, Math.min(1.35, best.sc));
  return best;
}
function hofTablePages(list, o){
  const events = fhEvents(list);
  const W = 964, H = 962, GAP = 18;
  const tile = (e, wide) => { const org = fhOrg(e.h);
    const champs = e.items.filter(x=>hftCol(x)==='champion'), podium = e.items.filter(x=>hftCol(x)!=='champion');
    // Wide tiles (dense pages): each place is its medal + name, explained once by the key under the grid.
    const champ = champs.map(x=>wide
      ? `<div class="t2-ch t2-cw">${hofBadge(x)}<b>${esc(hofPlayer(x).name)}</b></div>`
      : `<div class="t2-ch">${hofAvatar(x, 80)}<em>${esc(x.type==='award' ? hofTitle(x) : 'Champion')}</em><b>${esc(hofPlayer(x).name)}</b></div>`).join('');
    // Tall tiles show runner-up and third place with their pictures too; wide tiles keep them to one line.
    const pod = podium.map(x=>wide
      ? `<div class="t2-p ${fhKind(x)}">${hofBadge(x)}<b>${esc(hofPlayer(x).name)}</b></div>`
      : `<div class="t2-p t2-pp ${fhKind(x)}"><div class="t2-pav">${hofAvatar(x, 52)}${hofBadge(x)}</div><span><em>${HC_PLACE[fhKind(x)]}</em><b>${esc(hofPlayer(x).name)}</b></span></div>`).join('');
    const inner = `<div class="t2-h"><b>${esc(e.h.tournament || hofTitle(e.h))}</b><span class="ht-tags">${o.tags ? `<span class="ht-org ${org.cls}">${esc(org.text)}</span>` : ''}<span class="ht-date">${esc(hofDate(e.h) || 'Undated')}</span></span></div><div class="t2-m">${champ}</div><div class="t2-pod">${pod}</div>`;
    // Wide tiles: picture and text side by side with plain flex boxes (the export renderer drops pictures in spanned grid cells).
    return wide ? `<div class="t2"><div class="t2-av">${champs[0] ? hofAvatar(champs[0], 80) : ''}</div><div class="t2-b">${inner}</div></div>` : `<div class="t2">${inner}</div>`;
  };
  const page = (part, i, n) => {
    let g = hofGrid(part.length, W, H, GAP);
    if(g.mode==="h") g = hofGrid(part.length, W, H - 66, GAP);   // room for the medal key
    const key = g.mode==='h' ? `<div class="t2-key">${['champion','runner_up','third'].filter(k=>part.some(e=>e.items.some(x=>hftCol(x)===k))).map(k=>`<span>${hofBadge({type:k})}${HC_PLACE[k]}</span>`).join('')}</div>` : '';
    return fbSheet(o.t || null, o.title, o.meta, `<div class="t2-grid ${g.mode==='h' ? 't2-wide' : 't2-tall'}" style="--tw:${g.tw}px;--th:${g.th}px;--s:${g.sc.toFixed(3)};gap:${GAP}px">${part.map(e=>tile(e, g.mode==='h')).join('')}</div>${key}`, i+1, n, 'fx t2-pg');
  };
  if(o.single) return [page(events, 0, 1)];
  // Twelve tournaments a page at most (o.perPage when given), shared out evenly so every page holds about the same.
  const per = o.perPage || 12, n = Math.ceil(events.length/per), parts = chunk(events, Math.ceil(events.length/n));
  return parts.map((part, i)=>page(part, i, parts.length));
}
function fbHof(sel){
  sel = sel || {side: EXPORT_CTX.scope==='both' ? 'both' : undefined, year: hofFilter.year};
  if(EXPORT_CTX.scope==='league') return fbLeagueChamps();
  const {side, year, list} = hofSel(sel);
  if(!list.length){ toast('Nothing to export yet', true); return }
  const t = list.filter(h=>h.type==='champion').length;
  const meta = `${side==='both' ? 'MG and national tournaments · ' : ''}${list.length} achievement${list.length===1?'':'s'} · ${t} title${t===1?'':'s'}`;
  const pages = hofTablePages(list, {title:`${hofSideTitle(side)}${year ? ` ${year}` : ''}`, meta, tags: side!=='ours', years: !year, single: !!year});
  EXPORT_CTX.zMax = 1; EXPORT_CTX.zMin = 0.62;
  return renderSheets(pages, FB.w, `${slug(side==='both' ? 'hall_of_fame_mg_national' : hofSideTitle(side))}${year ? `_${year}` : ''}`);
}
/* One place for every Hall of Fame export: pick the poster, the tournaments and the year, then the format. */
async function exportHof(what){
  if(!isAdmin()){ toast('Only organisers can export', true); return }
  const years = [...new Set(hofAll().filter(h=>!h.live).map(hofYearOf).filter(Boolean))].sort().reverse();
  EXPORT_CTX.groups = [
    {key:'what', label:'Poster', value: what || 'hof', options:[{id:'hof', label:'Hall of Fame'}, {id:'titles', label:'Honours table'}, {id:'league', label:'League champions'}]},
    {key:'side', label:'Tournaments', value: hofFilter.org==='other' ? 'other' : 'ours', options:[{id:'ours', label:'MG'}, {id:'other', label:'National'}, {id:'both', label:'MG + National'}], hide:'league'},
    {key:'year', label:'Year', value: years.includes(hofFilter.year) ? hofFilter.year : 'all', options:[{id:'all', label:'All time'}, ...years.map(y=>({id:y, label:y}))], hide:'league'},
  ];
  const pick = await chooseExportFormat(1);
  if(!pick) return;
  const sel = pick.sel || {};
  EXPORT_CTX.fb = true; EXPORT_CTX.preset = {format:pick.format, fb:true};
  try{ await (sel.what==='league' ? fbLeagueChamps() : sel.what==='titles' ? fbDecorated(sel) : fbHof(sel)) }
  finally { EXPORT_CTX.fb = false; EXPORT_CTX.preset = null; EXPORT_CTX.scope = null }
}

/* One player's achievements (MG and national together), all time or one year. From the player's profile. */
function fbAchievements(pid, scope){
  const p = STORE.players.find(x=>x.id===pid); if(!p) return;
  const yr = scope && scope!=='all' ? String(scope) : '';
  // Both sides are always counted: MG tournaments and national ones (friendlies included).
  const list = hofAll().filter(h=>hofHasPlayer(h, pid) && !h.live && (!yr || hofYearOf(h)===yr));
  if(!list.length){ toast(yr ? `No achievements in ${yr}` : 'No achievements yet', true); return }
  const mg = list.filter(h=>hofSideOf(h)==='ours').length, nat = list.length - mg;
  const years = [...new Set(list.map(h=>hofYearOf(h)).filter(Boolean))];
  const events = list.map(h=>({h, items:[h], y: hofYearOf(h) || 'Undated'}));
  // Fixed layout, the same sizes on every page: player card, one row of totals, then up to six equal rows.
  const c = {champion:0, runner_up:0, third:0, award:0}; list.forEach(h=>{ c[fhKind(h)]++ });
  const span = yr ? `Achievements in ${esc(yr)}` : `All achievements${years.length>1 ? ` · ${years.at(-1)}–${years[0]}` : ''}`;
  const hero = `<div class="fa2-hero">${renderAvatar(p, 120)}<div class="fa2-who"><b>${esc(p.name)}</b><span>${span}</span></div><div class="fa2-total"><b>${list.length}</b><span>${list.length===1?'Achievement':'Achievements'}</span></div></div>`;
  const cells = [
    ...['champion','runner_up','third','award'].filter(k=>c[k]).map(k=>`<div>${hofBadge({type:k})}<b>${c[k]}</b><span>${FH_LABEL[k][c[k]===1?0:1]}</span></div>`),
    `<div class="fa2-side"><b>${mg}</b><span class="ht-org mg">MG</span></div>`,
    `<div class="fa2-side"><b>${nat}</b><span class="ht-org nat">NATIONAL</span></div>`,
  ];
  const stats = `<div class="fa2-stats" style="--n:${cells.length}">${cells.join('')}</div>`;
  const row = h => { const org = fhOrg(h), k = fhKind(h);
    return `<div class="fa2-row ${k}">${hofBadge(h)}<div class="fa2-t"><b>${esc(h.tournament || hofTitle(h))}</b><span class="ht-tags"><span class="ht-org ${org.cls}">${esc(org.text)}</span><span class="ht-date">${esc(hofDate(h) || 'Undated')}</span></span></div><em>${esc(h.type==='award' ? hofTitle(h) : HOF_TYPES[h.type]?.label || 'Achievement')}</em></div>` };
  const page = (part, i, n) => fbSheet(null, yr ? `Achievements ${yr}` : 'Achievements', `${esc(p.name)} · MG and national`,
    (i===0 ? hero + stats : '') + `<div class="fa2-list">${part.map(e=>row(e.h)).join('')}</div>`, i+1, n, 'fx fa2-pg');
  // Up to six achievements on one page; more than six are shared out evenly (7 → 4 + 3, 12 → 6 + 6, 13 → 5 + 4 + 4).
  const n = Math.ceil(events.length/6), parts = chunk(events, Math.ceil(events.length/n));
  EXPORT_CTX.zMax = 1.1; EXPORT_CTX.zMin = 0.6;
  return renderSheets(parts.map((part, i)=>page(part, i, parts.length)), FB.w, `${slug(p.name)}_achievements${yr ? `_${yr}` : ''}`);
}
async function exportAchievements(pid){
  if(!isAdmin()){ toast('Only organisers can export', true); return }
  const list = hofAll().filter(h=>hofHasPlayer(h, pid) && !h.live);
  if(!list.length){ toast('No achievements to export yet', true); return }
  const years = [...new Set(list.map(h=>hofYearOf(h)).filter(Boolean))].sort().reverse();
  EXPORT_CTX.scopes = [{id:'all', label:'All time'}, ...years.map(y=>({id:y, label:y}))];
  const pick = await chooseExportFormat(1);
  if(!pick) return;
  EXPORT_CTX.fb = true; EXPORT_CTX.preset = {format:pick.format, fb:true};
  try{ await fbAchievements(pid, pick.scope || 'all') } finally { EXPORT_CTX.fb = false; EXPORT_CTX.preset = null; EXPORT_CTX.scope = null }
}

/* Most titles: a ranking table; the column heads say what each medal is. */
function fbDecorated(sel){
  const {side, year:yr, list} = hofSel(sel || {side: EXPORT_CTX.scope==='both' ? 'both' : undefined, year: hofFilter.year});
  const both = side==='both', sideName = both ? 'MG and national tournaments' : side==='other' ? 'National tournaments' : 'MG tournaments';
  const ranked = hofRanked(hofTally(list));
  if(!ranked.length){ toast('Nothing to export yet', true); return }
  const cell = n => n ? `<b>${n}</b>` : '<span class="dim">–</span>';
  const th = (k, label) => `<th class="mt-th"><span>${hofBadge({type:k})}<em>${label}</em></span></th>`;
  const page = (part, i, n) => fbSheet(null, `Honours Table${yr ? ` ${yr}` : ''}`, `${esc(sideName)} · ${ranked.length} player${ranked.length===1?'':'s'}`,
    `<div class="fb-card mt-card"><table class="fbt fbt-mt"><colgroup><col class="c-rk"><col><col class="c-m"><col class="c-m"><col class="c-m"><col class="c-pts"></colgroup><thead><tr><th>#</th><th class="l">Player</th>${th('champion','Titles')}${th('runner_up','Runner-up')}${th('third','Third')}<th class="pts">Total</th></tr></thead><tbody>
      ${part.map(x=>`<tr class="${x.rank<=3?'top p'+x.rank:''}"><td>${rankBadge(x.rank, MEDAL_BY_RANK[x.rank], x.tied)}</td><td class="l nm"><span class="fb-who">${hofAvatar(x.h, 46)}<b>${esc(hofPlayer(x.h).name)}</b></span></td><td>${cell(x.champion)}</td><td>${cell(x.runner_up)}</td><td>${cell(x.third)}</td><td class="pts"><span class="fb-pts">${x.total}</span></td></tr>`).join('')}
    </tbody></table></div>
    <div class="fb-legend">Ranked by titles, then runner-up and third places · the same record shares the position</div>`, i+1, n);
  EXPORT_CTX.zMax = ranked.length <= 8 ? 1.3 : 1.15;
  return renderSheets(fbPack(ranked, page, {even:true, max:12}), FB.w, `${slug(both ? 'mg_national' : side==='other' ? 'national' : 'mg')}_honours_table${yr ? `_${yr}` : ''}`);
}

/* Milandhoo Efootball League champions: every season on one page, oldest first. */
const LEAGUE_RE = /milandhoo\s*e-?\s*football\s*league\s*(?:s|season)\s*(\d+)/i;
function leagueChampions(){
  const seen = new Set(), out = [];
  hofAll().filter(h=>h.type==='champion' && !h.live && LEAGUE_RE.test(h.tournament||'')).forEach(h=>{
    const s = +LEAGUE_RE.exec(h.tournament)[1]; if(seen.has(s)) return; seen.add(s); out.push({s, h});
  });
  return out.sort((a,b)=>a.s-b.s);
}
function fbLeagueChamps(){
  const list = leagueChampions();
  if(!list.length){ toast('No league champions yet', true); return }
  const c = {}; list.forEach(x=>{ const k = hofKey(x.h); (c[k] = c[k] || {h:x.h, n:0}).n++ });
  const multi = Object.values(c).filter(x=>x.n>1).sort((a,b)=>b.n-a.n || hofPlayer(a.h).name.localeCompare(hofPlayer(b.h).name)).slice(0, 3);
  // Four seasons a row (five past 20), every tile the same; up to 20 seasons fit with room to spare.
  const cols = list.length<=3 ? list.length : list.length<=20 ? 4 : 5, rows = Math.ceil(list.length/cols);
  const latest = list.at(-1).s;
  const top = multi.length ? `<div class="lc-top"><span class="lc-top-l">Most league titles</span><div class="lc-top-list">${multi.map(x=>`<span class="lc-chip">${hofAvatar(x.h, 40)}<b>${esc(hofPlayer(x.h).name)}</b><em>${x.n}</em></span>`).join('')}</div></div>` : '';
  // Half-column grid so a short last row sits in the middle. Every tile is the same size; the newest season
  // is the gold tile with "Current champion" written under the name.
  const rem = list.length % cols, lastStart = list.length - rem;
  const tiles = list.map((x, i)=>{
    const now = i===list.length-1;
    return `<div class="lc-t ${now ? 'now' : ''}" style="grid-column:${rem && i===lastStart ? (cols-rem)+1 : 'auto'} / span 2"><div class="lc-t-h"><span class="lc-s"><small>Season</small><b>${x.s}</b></span><span class="lc-d">${esc(hofDate(x.h) || '')}</span></div>${hofAvatar(x.h, 76)}<b class="lc-n">${esc(hofPlayer(x.h).name)}</b>${now ? '<span class="lc-now">Current champion</span>' : ''}</div>`;
  }).join('');
  const first = list[0].s;
  const seasons = list.length===1 ? `Season ${first}` : `Seasons ${first}–${latest}`;
  // The MG logo, not a season's poster logo: this page covers every season.
  const page = fbSheet(null, 'League Champions', `Milandhoo Efootball League · ${seasons}`,
    `${top}<div class="lc-grid" style="--cols:${cols};--rows:${rows}">${tiles}</div>`, 1, 1, `fx lc-pg lc-c${cols} lc-r${Math.min(rows,6)}`);
  return renderSheets([page], FB.w, 'milandhoo_league_champions');
}

/* =========================
   YEAR IN REVIEW (admin): the year's leaders across every tournament played in the app, plus every
   achievement of the year (MG and national). Matches count the same way as the leaderboard: a knockout
   tie is one match, unplayed (NR) and forfeited matches are left out.
   ========================= */
function yearStats(y){
  const ys = String(y), rows = {}, tours = new Set(); let matches = 0, goals = 0;
  const known = new Set(STORE.players.map(p=>p.id));
  const row = pid => rows[pid] = rows[pid] || {id:pid, p:0, w:0, d:0, l:0, gf:0, ga:0};
  const tWhen = t => String(t.completedAt || t.startDateTime || t.date || t.createdAt || '');
  const inYear = (when, t) => String(when || tWhen(t)).slice(0,4)===ys;
  STORE.tournaments.forEach(t=>{
    (t.fixtures||[]).forEach(f=>{
      if(!realResult(f) || !inYear(f.scoredAt, t)) return;
      tours.add(t.id); matches++; goals += f.score1 + f.score2;
      [[f.team1, f.score1, f.score2], [f.team2, f.score2, f.score1]].forEach(([pid, a, b])=>{ if(!known.has(pid)) return; const r = row(pid); r.p++; r.gf += a; r.ga += b; if(a>b) r.w++; else if(a<b) r.l++; else r.d++ });
    });
    (t.knockoutBracket||[]).forEach(round=>round.forEach(m=>{
      if(m.isBye || !m.team1 || !m.team2 || !m.winner || !inYear(m.scoredAt, t)) return;
      const r = koResult(t, m); tours.add(t.id); matches++;
      if(r.goals) goals += r.goals[0] + r.goals[1];
      [[m.team1, 0], [m.team2, 1]].forEach(([pid, side])=>{ if(!known.has(pid)) return; const x = row(pid); x.p++; if(r.goals){ x.gf += r.goals[side]; x.ga += r.goals[1-side] } if(m.winner===pid) x.w++; else x.l++ });
    }));
  });
  const list = Object.values(rows);
  const maxP = Math.max(0, ...list.map(r=>r.p)), minP = Math.max(3, Math.ceil(maxP*0.4));
  const hof = hofAll().filter(h=>!h.live && hofYearOf(h)===ys);
  const titles = {}; hof.filter(h=>h.type==='champion' && h.playerId).forEach(h=>{ (titles[h.playerId] = titles[h.playerId] || {id:h.playerId, n:0}).n++ });
  return {y: ys, rows: list, tours: tours.size, matches, goals, minP, hof, titles: Object.values(titles)};
}
/* Each award: the leaders (ties share it) and the next best value. */
function yearAwards(Y){
  const qual = Y.rows.filter(r=>r.p >= Y.minP);
  const pct = r => r.p ? r.w/r.p : 0, gpm = r => r.p ? r.ga/r.p : 99;
  const defs = [
    {k:'scorer', title:'Top scorer', icon:'goal', rows:Y.rows, v:r=>r.gf, fmt:v=>v, unit:v=>v===1?'goal':'goals'},
    {k:'wins', title:'Most wins', icon:'trophy', rows:Y.rows, v:r=>r.w, fmt:v=>v, unit:v=>v===1?'win':'wins'},
    {k:'gd', title:'Best goal difference', icon:'trending-up', rows:Y.rows, v:r=>r.gf-r.ga, fmt:v=>(v>0?'+':v<0?'−':'')+Math.abs(v), unit:()=>'goal difference'},
    {k:'defence', title:'Best defence', icon:'shield', rows:qual, v:gpm, low:true, fmt:v=>v.toFixed(2), unit:()=>'conceded a match', note:`At least ${Y.minP} matches`},
    {k:'ratio', title:'Best win ratio', icon:'percent', rows:qual, v:pct, fmt:v=>Math.round(v*100)+'%', unit:()=>'of matches won', note:`At least ${Y.minP} matches`},
    {k:'titles', title:'Most titles', icon:'award', rows:Y.titles, v:r=>r.n, fmt:v=>v, unit:v=>v===1?'title':'titles', note:'MG and national'},
  ];
  return defs.map(d=>{
    const vals = [...new Set(d.rows.map(d.v))].sort((a,b)=> d.low ? a-b : b-a);
    const best = vals[0], nextV = vals[1];
    const ok = d.rows.length && (d.low || best > 0);
    const by = v => d.rows.filter(r=>d.v(r)===v).map(r=>r.id).sort((a,b)=>playerName(a).localeCompare(playerName(b)));
    return {...d, leaders: ok ? by(best) : [], best, next: ok && nextV!==undefined && (d.low || nextV > 0) ? {ids:by(nextV), v:nextV} : null};
  });
}
function yearsWithData(){
  const ys = new Set();
  STORE.tournaments.forEach(t=>{ (t.fixtures||[]).forEach(f=>{ if(realResult(f)) ys.add(String(f.scoredAt || t.completedAt || t.startDateTime || t.date || t.createdAt || '').slice(0,4)) }) });
  hofAll().forEach(h=>{ const y = hofYearOf(h); if(y) ys.add(y) });
  return [...ys].filter(y=>/^\d{4}$/.test(y)).sort().reverse();
}
const YEAR_PICK = {y:''};
function yearReviewHTML(){
  const years = yearsWithData();
  if(!years.length) return `<section class="card empty"><div class="empty-title">No results yet</div><div class="text-sm">The year in review fills in as results are entered.</div></section>`;
  if(!years.includes(YEAR_PICK.y)) YEAR_PICK.y = years[0];
  const Y = yearStats(YEAR_PICK.y), A = yearAwards(Y);
  const names = ids => ids.slice(0,2).map(id=>esc(playerName(id))).join(' & ') + (ids.length>2 ? ` +${ids.length-2}` : '');
  return `<section class="card yr-card">
    <div class="card-head" style="margin:0"><div><h2 class="card-title">Year in review</h2><p class="page-sub">The year's leaders from every result in the app, and every achievement of the year (MG and national).</p></div>
      <button type="button" class="btn btn-primary" onclick="exportYearReview('${Y.y}')">${ic('download',16)}<span>Export ${Y.y}</span></button></div>
    <div class="hf-years" role="group" aria-label="Year">${years.map(y=>`<button type="button" class="hf-year-btn ${y===Y.y?'on':''}" aria-pressed="${y===Y.y}" onclick="YEAR_PICK.y='${y}'; renderAdmin()">${y}</button>`).join('')}</div>
    ${statStrip([['trophy','Tournaments', Y.tours], ['swords','Matches', Y.matches], ['goal','Goals', Y.goals], ['award','Achievements', Y.hof.length]])}
    <div class="yr-list">${A.map(a=>`<div class="yr-row">${ic(a.icon,18)}<span class="yr-t">${a.title}${a.note?`<small>${esc(a.note)}</small>`:''}</span><b>${a.leaders.length ? names(a.leaders) : '—'}</b><em>${a.leaders.length ? `${a.fmt(a.best)} ${a.unit(a.best)}` : ''}</em></div>`).join('')}</div>
  </section>`;
}
function exportYearReview(y){
  if(!isAdmin()){ toast('Only organisers can export', true); return }
  EXPORT_CTX.rerun = ()=>fbYearReview(y);
  return renderSheets(['<div></div>'], FB.w, `milandhoo_${y}`);
}
function fbYearReview(y){
  const Y = yearStats(y), A = yearAwards(Y);
  if(!Y.matches && !Y.hof.length){ toast(`Nothing to export for ${y}`, true); return }
  const nm = ids => ids.slice(0,2).map(id=>esc(playerName(id))).join(' &amp; ') + (ids.length>2 ? ` <small>+${ids.length-2}</small>` : '');
  const tile = a => {
    const p = a.leaders.length ? STORE.players.find(x=>x.id===a.leaders[0]) || {name:playerName(a.leaders[0])} : null;
    return `<div class="yr-a ${a.k}"><div class="yr-a-h">${ic(a.icon, 22)}<b>${a.title}</b>${a.note ? `<small>${esc(a.note)}</small>` : ''}</div>
      ${p ? `<div class="yr-a-m">${a.leaders.length>1 ? `<span class="yr-avs">${a.leaders.slice(0,2).map(id=>renderAvatar(STORE.players.find(x=>x.id===id) || {name:playerName(id)}, 80)).join('')}</span>` : renderAvatar(p, 80)}<div class="yr-a-n"><b>${nm(a.leaders)}</b><span><em>${a.fmt(a.best)}</em> ${a.unit(a.best)}</span></div></div>
      <div class="yr-a-f">${a.next ? `Next: ${nm(a.next.ids)} · ${a.fmt(a.next.v)}` : '&nbsp;'}</div>` : '<div class="yr-a-m none">No results yet</div>'}</div>`;
  };
  const per = Y.matches ? (Math.round(Y.goals/Y.matches*10)/10).toFixed(1) : '0.0';
  const nums = `<div class="yr-nums"><div><b>${Y.tours}</b><span>Tournaments</span></div><div><b>${Y.matches}</b><span>Matches</span></div><div><b>${Y.goals}</b><span>Goals</span></div><div><b>${per}</b><span>Goals a match</span></div></div>`;
  const p1 = fbSheet(null, `${Y.y} in review`, 'Milandhoo Efootball · leaders of the year', nums + `<div class="yr-grid">${A.map(tile).join('')}</div>`, 1, 1, 'fx yr-pg');
  const pages = [p1];
  // The year's achievements: six tournaments a page at most, so each tile has room to breathe.
  if(Y.hof.length) pages.push(...hofTablePages(Y.hof, {title:`${Y.y} achievements`, meta:`MG and national tournaments · ${Y.hof.length} achievement${Y.hof.length===1?'':'s'}`, tags:true, single:true}));
  EXPORT_CTX.zMax = 1; EXPORT_CTX.zMin = 0.62;
  return renderSheets(fbRenumber(pages), FB.w, `milandhoo_${Y.y}_in_review`);
}

/* =========================
   BRACKET CHART: the whole knockout on one page, drawn from both ends towards the Final in the middle.
   Top half: first round at the top, rounds step down to the Final. Bottom half mirrors it.
   Works for 2 to 16 players in a clean bracket (each tie feeds one tie of the next round).
   ========================= */
function bcRounds(t){
  const kb = t.knockoutBracket || []; if(kb.length < 2 || frMode(t)==='vs') return null;
  const rounds = kb.map(r=>r.filter(m=>!isThirdMatch(m)));
  for(let i=0;i<rounds.length;i++){ if(rounds[i].length !== 2**(rounds.length-1-i)) return null }
  return rounds.length <= 4 ? rounds : null;
}
function fbBracketChart(t){
  const rounds = bcRounds(t); if(!rounds) return fbBracket(t, true);
  // Every box is the same size, every row the same height (2R-1 rows: the halves and the centre row),
  // and the centre row holds Champion · Final · 3rd place side by side. Deadlines sit in one strip on top.
  const R = rounds.length, W = 968, H = 884, BW = 212, BH = 92, rowH = H / (2*R - 1);
  const third = thirdMatchOf(t), fin = rounds[R-1][0];
  const lines = [];
  const rowY = (half, r) => (half===0 ? r : 2*R - 2 - r) * rowH + (rowH - BH)/2;
  const place = (half, r) => {
    const all = rounds[r], n = all.length/2, set = half===0 ? all.slice(0, n) : all.slice(n), gap = W / n;
    return set.map((m, i)=>({m, x: gap*i + (gap - BW)/2, y: rowY(half, r), w: BW, h: BH}));
  };
  const layout = [0,1].map(half=>rounds.slice(0, R-1).map((_, r)=>place(half, r)));
  const cy = (R-1)*rowH + (rowH - BH)/2, fx = (W - BW)/2, side = 44;
  const finBox = {m:fin, x:fx, y:cy, w:BW, h:BH};
  const elbow = (x1, y1, x2, y2) => { const ym = (y1+y2)/2; lines.push(`M${x1} ${y1}V${ym}H${x2}V${y2}`) };
  [0,1].forEach(half=>{
    for(let r=0; r<R-1; r++) layout[half][r].forEach((b, i)=>{
      const par = r < R-2 ? layout[half][r+1][Math.floor(i/2)] : finBox, cx = b.x + b.w/2, px = par.x + par.w/2;
      if(half===0) elbow(cx, b.y + b.h, px, par.y); else elbow(cx, b.y, px, par.y + par.h);
    });
  });
  // Total, then the deciding score in brackets when the aggregate was level: 6 (3).
  const sideRow = (m, k) => {
    const id = k ? m.team2 : m.team1, r = koResult(t, m), sc = m.isBye ? '' : (r.total ? r.total[k] : '');
    const dec = r.byPens && m.pens ? [m.pens.a, m.pens.b] : r.byTb && m.tb ? [m.tb.a, m.tb.b] : null;
    return `<div class="kc-r ${m.winner && m.winner===id ? 'w' : ''} ${!id ? 'tbd' : ''}"><span class="nm">${id ? esc(playerName(id)) : (m.isBye ? 'Bye' : 'TBD')}</span><b>${sc}${dec && sc!=='' ? `<small><i>(</i>${dec[k]}<i>)</i></small>` : ''}</b></div>`;
  };
  // Header tag only for how a level tie was decided; the scores themselves sit in the rows.
  const extra = m => { const r = koResult(t, m); return r.byPens ? '(Pens)' : r.byTb ? '(TB)' : '' };
  const tieHTML = (b, cls='', label) => `<div class="kc-tie ${cls}" style="left:${b.x}px;top:${b.y}px;width:${b.w}px;height:${b.h}px"><div class="kc-h"><span>${esc(label || koCode(t, b.m))}</span>${extra(b.m) ? `<em>${esc(extra(b.m))}</em>` : ''}</div>${sideRow(b.m, 0)}${sideRow(b.m, 1)}</div>`;
  const champ = fin?.winner ? playerName(fin.winner) : '';
  const centre = `${tieHTML(finBox, 'final', 'Final')}
    <div class="kc-tie kc-champ ${champ ? '' : 'tbd'}" style="left:${fx - side - BW}px;top:${cy}px;width:${BW}px;height:${BH}px"><div class="kc-h"><span>Champion</span></div><div class="kc-cb">${ICON.cup}<b>${champ ? esc(champ) : 'TBD'}</b></div></div>
    ${third ? tieHTML({m:third, x:fx + BW + side, y:cy, w:BW, h:BH}, 'third', '3rd place') : ''}`;
  const dls = (t.rules?.roundDeadlines) || {};
  const strip = isFriendly(t) ? '' : `<div class="kc-dl">${rounds.map(r=>r[0]?.round).filter(Boolean).map(rn=>`<div><span>${esc(rn)}</span><b>${dls[rn] ? esc(fmtShort(dls[rn])) : '—'}</b></div>`).join('')}</div>`;
  const body = `${strip}<div class="bc" style="width:${W}px;height:${H}px">
    <svg class="kc-lines" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><path d="${lines.join('')}"/></svg>
    ${layout.flat(2).map(b=>tieHTML(b)).join('')}
    ${centre}
  </div>`;
  return renderSheets([fbSheet(t, 'Knockout bracket', koFmtLabel(t), body, 1, 1, 'fx kc-pg')], FB.w, `${slug(t.name)}_bracket_chart`);
}

function fbRules(tid, key){
  const t = STORE.tournaments.find(x=>x.id===tid);
  const secs = ruleSections(t).filter(s=>!key || s.id===key).filter(s=>key || secHasContent(t, s));
  if(!secs.length){ toast('Nothing to export yet', true); return }
  // A stage stays on one page whenever it fits at a readable size; otherwise rules first, then settings.
  // Each page says what it is in large type: the stage, then RULES or MATCH SETTINGS.
  const partName = sec => sec.part==='rules' ? 'Rules' : sec.part==='settings' ? 'Match settings' : 'Rules &amp; match settings';
  const tag = sec => `<div class="pz-rtag ${sec.part||'both'}"><span>${esc(sec.title)}</span><b>${partName(sec)}</b></div>`;
  const wrap = (sec, body) => `${tag(sec)}<div class="fb-card fb-rulecard">${body}</div>`;
  const sheet = (sec, body, i=1, n=1) => fbSheet(t, sec.title, partName(sec), wrap(sec, body), i, n);
  const fits = (sec, body) => fbMeasure(sheet(sec, body), 0.85) <= FB.h;
  const parts = [];
  secs.forEach(sec=>{
    const lines = sec.part==='settings' ? [] : ruleLines(ruleTextOf(t, sec.key)), set = sec.part==='rules' ? [] : settingsList(t, sec.key);
    const dl = t.rules?.roundDeadlines || {}, rounds = sec.key==='ko' && sec.part!=='rules' ? koDeadlineRounds(t).filter(x=>dl[x]) : [];
    const rulesHTML = (list, start=1) => list.length ? `<div class="fb-sec">${sec.part ? '' : '<h3>Rules</h3>'}<ol class="fb-rules" style="counter-reset:fbr ${start-1}">${list.map(l=>`<li>${esc(l)}</li>`).join('')}</ol></div>` : '';
    const setHTML = set.length ? `<div class="fb-sec">${sec.part ? '' : '<h3>Match settings</h3>'}<div class="fb-set">${set.map(x=>`<div><span>${esc(x.label)}</span><b>${esc(x.value)}</b></div>`).join('')}</div></div>` : '';
    const dlHTML = rounds.length ? `<div class="fb-sec"><h3>Round deadlines</h3><div class="fb-set dl">${rounds.map(x=>`<div><span>${esc(x)}</span><b>${fmtShort(dl[x])}</b></div>`).join('')}</div></div>` : '';
    const finDl = t.rules?.roundDeadlines?.Final;
    const groupDl = sec.key==='group' && t.groupDeadline ? `<div class="fb-note">${ICON.calendar}<span>Deadline <b>${fmtDateTime(t.groupDeadline)}</b></span></div>` : sec.key==='final' && finDl ? `<div class="fb-note">${ICON.calendar}<span>Final deadline <b>${fmtDateTime(finDl)}</b></span></div>` : '';
    const all = groupDl + rulesHTML(lines) + setHTML + dlHTML;
    if(fits(sec, all)){ parts.push({sec, body: all}); return }
    let cur = [], start = 1;
    lines.forEach((l, i)=>{
      if(cur.length && !fits(sec, groupDl + rulesHTML([...cur, l], start))){ parts.push({sec, body: groupDl + rulesHTML(cur, start)}); start = i+1; cur = [] }
      cur.push(l);
    });
    if(cur.length) parts.push({sec, body: groupDl + rulesHTML(cur, start)});
    if(set.length || rounds.length){
      if(fits(sec, setHTML + dlHTML)) parts.push({sec, body: setHTML + dlHTML});
      else { if(set.length) parts.push({sec, body: setHTML}); if(rounds.length) parts.push({sec, body: dlHTML}) }
    }
  });
  EXPORT_CTX.zPerPage = true; EXPORT_CTX.zMax = 2;   // rules and settings are read on a phone: let the content grow to fill the page
  return renderSheets(parts.map((pt, i)=>sheet(pt.sec, pt.body, i+1, parts.length)), FB.w, `${slug(t.name)}_${key ? slug(secLabel(secs[0])) + "_" : ""}rules`);
}

/* Stats export: two pages. 1) tournament numbers and the six leader boards, 2) match records and unbeaten players.
   One text scale throughout: titles 22, names 20, values 22 (bold), labels 14. */
function fbStatCard(d, rows){
  const fmt = d.fmt || (v=>v);
  const groups = statGroups(rows, d, 3);
  const names = (g, max) => { const n = g.rows.map(r=>esc(statPlayer(r.id).name) + (d.short ? ` <small class="fsc-sub">(${esc(d.short(r))})</small>` : '')); return n.length>max ? n.slice(0,max).join(', ') + ` +${n.length-max} more` : n.join(', ') };
  return `<div class="fsc">
    <div class="fsc-h">${statIco(d.icon, d.c)}<div><b>${d.title}</b>${d.hint?`<small>${d.hint}</small>`:''}</div></div>
    ${groups.length ? groups.map(g=>`<div class="fsc-row ${g.rk===1?'top':''}"><span class="fsc-rk">${g.rk}</span><span class="fsc-nm">${names(g, g.rk===1?3:2)}</span><b>${fmt(g.v)}</b></div>`).join('') : '<div class="fsc-empty">No results yet</div>'}
  </div>`;
}
function fbStats(tid){
  const t = STORE.tournaments.find(x=>x.id===tid); if(!t) return;
  const S = statsSummary(t); if(!S){ toast('No stats to export yet', true); return }
  const {matches, rows, goals, draws, biggestAll, highestAll, maxMargin, maxGoals, defs, unbeaten} = S;
  const recBlock = (list, label, unit) => `<div class="fsr"><div class="fsr-h"><b>${label}</b><span>${unit}${list.length>1?` · ${list.length} matches`:''}</span></div>${list.slice(0,4).map(m=>`<div class="fbf"><span class="a ${m.ga>m.gb?'w':''}">${esc(statPlayer(m.a).name)}</span><span class="sc">${m.ga} – ${m.gb}</span><span class="b ${m.gb>m.ga?'w':''}">${esc(statPlayer(m.b).name)}</span></div>`).join('')}${list.length>4?`<div class="fsr-more">+${list.length-4} more with the same record</div>`:''}</div>`;
  const nums = `<div class="fsn">
      <div><span>Matches</span><b>${matches.length}</b></div>
      <div><span>Goals</span><b>${goals}</b></div>
      <div><span>Per match</span><b>${(Math.round(goals/matches.length*10)/10).toFixed(1)}</b></div>
      <div><span>Draws</span><b>${draws}</b></div>
    </div>`;
  const unb = `<div class="fsr"><div class="fsr-h"><b>Still unbeaten</b><span>${defs.minNote ? defs.minNote.toLowerCase() : 'no defeats'}</span></div><div class="fb-unb">${unbeaten.length ? unbeaten.slice(0,10).map(r=>`<span>${esc(statPlayer(r.id).name)} <i>${r.w}W ${r.d}D</i></span>`).join('') + (unbeaten.length>10?`<span>+${unbeaten.length-10} more</span>`:'') : '<span>Nobody yet</span>'}</div></div>`;
  const p1 = fbSheet(t, 'Tournament stats', `${matches.length} matches played`, (isFriendly(t) ? frStatsHTML(t) : '') + nums + `<div class="fsg">${defs.list.map(d=>fbStatCard(d, rows)).join('')}</div>`, 1, 2);
  const p2 = fbSheet(t, 'Match records', `${matches.length} matches played`, recBlock(biggestAll, 'Biggest win', `${maxMargin} goal margin`) + recBlock(highestAll, 'Highest-scoring match', `${maxGoals} goals`) + unb, 2, 2);
  EXPORT_CTX.zPerPage = true;
  return renderSheets([p1, p2], FB.w, `${slug(t.name)}_stats`);
}

/* Standard player-fixtures export (a copy of the Player View card), kept as its own function so it has a Facebook layout too. */
function exportPlayerFixturesSheet(t, pid, filename){
  const el = document.getElementById('playerFixturesExport');
  if(!el){ toast('Nothing to export', true); return }
  return exportGenericSheet(el, t, playerName(pid), `${esc(t?.name||'')} · Fixtures &amp; results`, filename || `${slug(playerName(pid))}_fixtures`);
}
function fbPlayerFixtures(t, pid){
  if(!t || !pid){ toast('Nothing to export', true); return }
  // Every result of the tournament on one page, in order: group stage first, then each knockout round reached.
  const all = getPlayerFixtures(t, pid);
  if(!all.length){ toast('No fixtures yet', true); return }
  const ko = all.filter(f=>!/^(Group |Matchday )/.test(f.stage||''));
  const grp = all.filter(f=>!ko.includes(f));
  const done = all.filter(f=>f.result && f.result!=='np');
  const W = done.filter(f=>f.result==='win').length, L = done.filter(f=>f.result==='loss').length, D = done.filter(f=>f.result==='draw').length;
  let gf=0, ga=0; done.forEach(f=>{ if(f.goals){ gf+=f.goals[0]; ga+=f.goals[1] } });
  // Furthest stage reached.
  const lastKo = ko.at(-1), finalM = (t.knockoutBracket||[]).at(-1)?.[0];
  const reached = !ko.length ? (t.knockoutDrawn ? 'Group stage' : (grp[0]?.stage || '—'))
    : (lastKo.stage==='Final' && finalM?.winner) ? (finalM.winner===pid ? 'Champion' : 'Runner-up')
    : (lastKo.stage===THIRD && thirdMatchOf(t)?.winner) ? (thirdMatchOf(t).winner===pid ? '3rd place' : '4th place')
    : lastKo.result==='win' && !(t.knockoutBracket||[]).some(r=>r.some(m=>m.round!==lastKo.stage && (m.team1===pid||m.team2===pid) && !m.winner)) ? lastKo.stage : lastKo.stage;
  const res = r => r==='np' ? '<span class="fb-res np">NP</span>' : r ? `<span class="fb-res ${r}">${r==='win'?'W':r==='loss'?'L':'D'}</span>` : '<span class="fb-res p">–</span>';
  const grpCard = f => `<div class="fb-pfc">${res(f.result)}<div class="mid"><b>${esc(f.opponent ? playerName(f.opponent) : 'TBD')}</b></div><span class="sc ${f.score && f.result!=='np'?'':'pending'}">${f.result==='np' ? 'NP' : f.score ? esc(f.score.replace(' - ','–')) : 'Pending'}</span></div>`;
  const koRow = f => `<div class="fb-pko">${res(f.result)}<div class="mid"><span class="rd">${esc(f.stage||'')}</span><b>vs ${esc(f.opponent ? playerName(f.opponent) : 'TBD')}</b>${f.detail?`<small>${esc(f.detail)}</small>`:''}</div><span class="sc ${f.score?'':'pending'}">${f.score ? `<span class="scl">${esc(f.score.replace(' - ','–').replace(/ (agg|games)$/,''))}${f.dec ? `<em class="dec"><span class="br">(</span>${f.dec[0]}–${f.dec[1]}<span class="br">)</span></em>` : ''}</span>` + (/ agg$/.test(f.score)?'<i>agg</i>':/ games$/.test(f.score)?'<i>games</i>':'') : 'Pending'}</span></div>`;
  const grpTitle = t.format==='league' ? 'League' : (grp[0]?.stage || 'Group stage');
  const page = fbSheet(t, playerName(pid), 'All results',
    `<div class="fb-psum">
      <div><span>Played</span><b>${done.length}</b></div>
      <div><span>W · D · L</span><b>${W}<i>·</i>${D}<i>·</i>${L}</b></div>
      <div><span>Goals</span><b>${gf}<i>–</i>${ga}</b></div>
      <div class="hl"><span>Reached</span><b>${esc(reached)}</b></div>
    </div>
    ${grp.length ? `<div class="fb-psec"><div class="fb-psec-h"><b>${esc(grpTitle)}</b><span>${grp.filter(f=>f.result).length}/${grp.length} played</span></div><div class="fb-pfgrid ${grp.length<=6 || !ko.length && grp.length<=10 ? 'one' : ''}">${grp.map(grpCard).join('')}</div></div>` : ''}
    ${ko.length ? `<div class="fb-psec"><div class="fb-psec-h"><b>Knockout</b><span>${ko.length} ${ko.length===1?'round':'rounds'}</span></div><div class="fb-pkos">${ko.map(koRow).join('')}</div></div>` : ''}`, 1, 1);
  return renderSheets([page], FB.w, `${slug(playerName(pid))}_fixtures`);
}

/* Each export remembers how to rebuild itself, and uses its Facebook layout when that size is chosen. */
setTimeout(()=>{
  const map = {exportStandingsSheet:fbStandings, exportFixturesSheet:fbFixtures, exportBracketSheet:fbBracket, exportRoundAsJPEG:fbRound,
    exportParticipantsSheet:fbParticipants, exportLeaderboardSheet:fbLeaderboard, exportHofSheet:fbHof, exportDecoratedSheet:fbDecorated,
    exportRulesSheet:fbRules, exportStatsSheet:fbStats, exportPlayerFixturesSheet:fbPlayerFixtures};
  Object.entries(map).forEach(([n, fbFn])=>{
    const orig = window[n]; if(typeof orig!=='function' || orig.__wrapped) return;
    const w = function(...a){ if(EXPORT_CTX.fb) return fbFn(...a); EXPORT_CTX.rerun = ()=>window[n](...a); return orig.apply(this, a) };
    w.__wrapped = true; window[n] = w;
  });
}, 0);

/* =========================
   AUTO-CALCULATE STATS
   Everything is recalculated from the saved results each time, so edits and deletions
   are reflected straight away and nothing can be counted twice.
   ========================= */
const PTS = {win:3, draw:1, loss:0, koBonus:0, place:{champion:10, runner_up:0, third:0, fourth:0}};
const PLACE_RANK = {champion:4, runner_up:3, third:2, fourth:1};
function ptsLegendHTML(){ const [h, rest] = PTS_LEGEND.split(': '); return `${esc(h)}: ` + rest.split(' | ').map(x=>`<span style="white-space:nowrap">${esc(x)}</span>`).join(' | ') }
const PTS_LEGEND = 'Ranking Points: Win +3 | Draw +1 | Loss 0 | Champion +10';
const PTS_RANKING = 'Equal points share the position. Only MG tournaments count.';
/* With a cutoff (ISO time), results entered at or after it are left out: the table as it stood before. */
function calculateAllStats(cutoff){
  const players = STORE.players, tournaments = STORE.tournaments;
  const after = x => !!(cutoff && x && String(x) >= cutoff);
  const stats = {};
  players.forEach(p=>{ stats[p.id] = {matches:0, wins:0, draws:0, losses:0, gf:0, ga:0, koWins:0, tourneyWins:0, tourneyRunnerUp:0, tourneyThird:0, tourneyFourth:0, pts:0, ptsMatch:0, ptsKo:0, ptsPlace:0, achievements:[], titles:[], lastAt:'', addedAt:String(p.createdAt||'')} });
  // One placing per player per tournament; the best one counts (bonuses never stack).
  const place = {};
  const addPlace = (key, pid, kind) => { if(!stats[pid]) return; const k = key+'|'+pid; if(!place[k] || PLACE_RANK[kind] > PLACE_RANK[place[k].kind]) place[k] = {pid, kind} };
  tournaments.forEach(t=>{
    // Every tournament in the app is organised by MG, friendlies included (guests have no stats entry).
    const tWhen = String(t.completedAt || t.startedAt || t.createdAt || '');
    const touch = pid => { const s = stats[pid]; if(s && tWhen > s.lastAt) s.lastAt = tWhen };
    (t.fixtures||[]).forEach(f=>{
      if(!realResult(f)) return;
      if(after(f.scoredAt)) return;
      const a = stats[f.team1], b = stats[f.team2];
      touch(f.team1); touch(f.team2);
      if(a){ a.matches++; a.gf+=f.score1; a.ga+=f.score2; if(f.score1>f.score2){ a.wins++; a.ptsMatch+=PTS.win } else if(f.score1<f.score2) a.losses++; else { a.draws++; a.ptsMatch+=PTS.draw } }
      if(b){ b.matches++; b.gf+=f.score2; b.ga+=f.score1; if(f.score2>f.score1){ b.wins++; b.ptsMatch+=PTS.win } else if(f.score2<f.score1) b.losses++; else { b.draws++; b.ptsMatch+=PTS.draw } }
    });
    (t.knockoutBracket||[]).forEach(round=>round.forEach(m=>{
      if(m.isBye || !m.team1 || !m.team2 || !m.winner) return;
      if(after(m.scoredAt)) return;
      touch(m.team1); touch(m.team2);
      const r = koResult(t, m);
      [[m.team1,0],[m.team2,1]].forEach(([pid,side])=>{
        const s = stats[pid]; if(!s) return;
        s.matches++;
        if(r.goals){ s.gf += r.goals[side]; s.ga += r.goals[1-side] }
        if(m.winner===pid){ s.wins++; s.koWins++; s.ptsMatch+=PTS.win } else s.losses++;
      });
    }));
    // Placing bonuses count as soon as each placing is decided (the Final, the 3rd place match, a finished league);
    // once the tournament is completed, the organisers' picks are used.
    const pl = isFriendly(t) ? friendlyPlacings(t) : decidedPlacings(t);
    if(pl){
      const key = 't:'+t.id;
      ['champion','runner_up','third','fourth'].forEach(k=>{ if(pl[k] && !after(pl.at[k])) addPlace(key, pl[k], k) });
    }
  });
  // Historical placings from the Hall of Fame. Entries for a tournament already in the app are skipped,
  // so the same tournament never pays out twice.
  const appIds = new Set(tournaments.map(t=>t.id)), appNames = new Set(tournaments.map(t=>String(t.name||'').trim().toLowerCase()));
  (STORE.hof||[]).forEach(h=>{
    if(!h.playerId || !PLACE_RANK[h.type] || h.organizer==='other') return;   // MG tournaments only
    const nm = String(h.tournament||'').trim().toLowerCase();
    if((h.sourceId && appIds.has(h.sourceId)) || appNames.has(nm)) return;
    addPlace('h:'+(nm || h.id), h.playerId, h.type);
  });
  const PLACE_FIELD = {champion:'tourneyWins', runner_up:'tourneyRunnerUp', third:'tourneyThird', fourth:'tourneyFourth'};
  const PLACE_LABEL = {champion:'Champion', runner_up:'Runner-up', third:'Third Place', fourth:'Fourth Place'};
  Object.entries(place).forEach(([k, x])=>{
    const s = stats[x.pid]; s[PLACE_FIELD[x.kind]]++; s.ptsPlace += PTS.place[x.kind];
    const key = k.slice(0, k.lastIndexOf('|'));
    const tn = key.startsWith('t:') ? (tournaments.find(t=>'t:'+t.id===key)?.name || '') : ((STORE.hof||[]).find(h=>h.playerId===x.pid && 'h:'+String(h.tournament||'').trim().toLowerCase()===key)?.tournament || '');
    s.achievements.push(`${PLACE_LABEL[x.kind]} · ${tn}`);
    if(x.kind==='champion' && tn) s.titles.push(tn);
  });
  Object.values(stats).forEach(s=>{ s.winPct = s.matches ? ((s.wins/s.matches)*100).toFixed(1) : '0.0'; s.pts = s.ptsMatch + s.ptsKo + s.ptsPlace });
  return stats;
}

/* Placings decided by results so far, as {champion, runner_up, third, fourth, at:{kind: ISO time}}:
   Final → champion and runner-up, 3rd place match → 3rd and 4th, a league once every match is played. */
function resultPlacings(t){
  const out = {at:{}};
  const set = (k, pid, at) => { if(pid){ out[k] = pid; out.at[k] = String(at || '') } };
  if(t.format==='league'){
    const g = t.groupData?.[0], fx = t.fixtures || [];
    if(!g || !fx.length || !fx.every(f=>hasScore(f.score1) && hasScore(f.score2))) return out;
    const at = fx.reduce((a,f)=> String(f.scoredAt||'') > a ? String(f.scoredAt) : a, '');
    const st = computeStandings(t, g);
    ['champion','runner_up','third','fourth'].forEach((k,i)=>set(k, st[i]?.playerId, at));
    return out;
  }
  const kb = t.knockoutBracket; if(!kb?.length || (t.format==='group_knockout' && !t.knockoutDrawn)) return out;
  const fin = kb.at(-1)?.[0];
  if(fin && !fin.isBye && fin.winner && fin.team1 && fin.team2){ set('champion', fin.winner, fin.scoredAt); set('runner_up', loserOf(fin), fin.scoredAt) }
  const tm = thirdMatchOf(t);
  if(tm?.winner){ set('third', tm.winner, tm.scoredAt); set('fourth', loserOf(tm), tm.scoredAt) }
  return out;
}
/* Placings that count for a tournament: live ones while it is being played, the organisers' picks once completed. */
/* A friendly's champion for the leaderboard: the organisers' pick once completed, else the Final's winner. */
function friendlyPlacings(t){
  if(!t || (t.status!=='active' && t.status!=='completed') || frMode(t)==='vs') return null;   // Team vs Team has no single champion
  const done = t.status==='completed' && t.champion;
  const r = done ? null : resultPlacings(t);
  const pid = done ? t.champion : r.champion;
  return pid ? {champion:pid, at:{champion: done ? String(t.completedAt||'') : r.at.champion}} : null;
}
function decidedPlacings(t){
  if(!t || isFriendly(t) || (t.status!=='active' && t.status!=='completed')) return null;
  if(t.status==='completed'){
    const pick = {champion:t.champion, runner_up:t.runnerUp, third:t.thirdPlace, fourth:t.fourthPlace};
    const src = Object.values(pick).some(Boolean) ? pick : resultPlacings(t);
    const out = {at:{}}, at = String(t.completedAt||'');
    ['champion','runner_up','third','fourth'].forEach(k=>{ if(src[k]){ out[k] = src[k]; out.at[k] = at } });
    return out.champion || out.runner_up || out.third ? out : null;
  }
  const r = resultPlacings(t);
  return r.champion || r.third ? r : null;
}
/* Hall of Fame entries that come straight from the app's tournaments (champion, runner-up, 3rd place).
   Whatever the Hall of Fame already holds for that tournament and placing (saved automatically or added by hand) wins. */
function hofFromTournaments(){
  const have = new Set();
  (STORE.hof||[]).filter(h=>!hofOldFriendlyWin(h)).forEach(h=>{ const n = 'n:'+String(h.tournament||'').trim().toLowerCase()+':'+h.type;
    if(h.sourceId){ have.add(h.sourceId+':'+h.type); have.add(h.sourceId+':'+h.type+':'+h.playerId) }
    have.add(n); have.add(n+':'+h.playerId) });
  const out = [];
  const entry = (t, pid, type, when, extra={}) => ({id:'auto-'+t.id+'-'+type, auto:true, live:t.status!=='completed', playerId:pid, playerName:playerName(pid), type, title:'', tournament:t.name, organizer:'ours', organizerName:'', date:when.slice(0,7), when, note:'', sourceId:t.id, ...extra});
  STORE.tournaments.forEach(t=>{
    const nm = String(t.name||'').trim().toLowerCase();
    // Friendlies: the knockout champion, or every player (with a profile) of the team that won a Team vs Team friendly.
    if(isFriendly(t)){
      if(frMode(t)==='vs'){
        if(t.status!=='completed') return;
        const res = t.friendly?.result || frScore(t).ties, w = res[0]>res[1] ? 0 : res[1]>res[0] ? 1 : -1;
        if(w<0) return;
        const team = frTeams(t)[w] || {}, when = String(t.completedAt||'') || new Date().toISOString();
        if(have.has(t.id+':champion') || have.has('n:'+nm+':champion')) return;
        out.push(entry(t, null, 'champion', when, {playerName:team.name||'Team', title:'Winner', team:team.name||'', teamIdx:w, friendly:'vs'}));
      } else {
        // Knockout friendly: the champion's team is the winner.
        const pl = friendlyPlacings(t), w = pl ? frTeamOf(t, pl.champion) : -1;
        if(w<0 || have.has(t.id+':champion') || have.has('n:'+nm+':champion')) return;
        out.push(entry(t, null, 'champion', pl.at.champion || String(t.completedAt||'') || new Date().toISOString(), {playerName:frTeamName(t, w), title:'Winner', team:frTeamName(t, w), teamIdx:w, friendly:'ko', note:`Champion: ${playerName(pl.champion)}`}));
      }
      return;
    }
    const pl = decidedPlacings(t); if(!pl) return;
    ['champion','runner_up','third'].forEach(type=>{
      const pid = pl[type]; if(!pid || have.has(t.id+':'+type) || have.has('n:'+nm+':'+type)) return;
      // One time for the whole tournament, so its placings stay together in order (champion, runner-up, 3rd).
      const when = Object.values(pl.at).reduce((x,y)=> y > x ? y : x, '') || String(t.completedAt||'') || new Date().toISOString();
      out.push({id:'auto-'+t.id+'-'+type, auto:true, live:t.status!=='completed', playerId:pid, playerName:playerName(pid), type, title:'', tournament:t.name, organizer:'ours', organizerName:'', date:when.slice(0,7), when, note:'', sourceId:t.id});
    });
  });
  return out;
}
/* The Hall of Fame as shown everywhere: saved entries plus placings already decided in the app's tournaments. */
function hofAll(){ return (STORE.hof||[]).filter(h=>!hofOldFriendlyWin(h)).concat(hofFromTournaments()).sort(hofSort) }
/* Team vs Team friendly wins were first saved once per player; they are now one entry for the team. */
function hofOldFriendlyWin(h){ return !!h.friendly && !!h.playerId }
/* Team titles (e.g. a 5v5 won as MG Quench) carry the team's logo and its players. Each player gets the
   title on their profile and in their achievement exports; the Honours table still counts solo results only. */
const hofIsTeam = h => Array.isArray(h.members) && h.members.length>0;
const hofHasPlayer = (h, pid) => h.playerId===pid || (hofIsTeam(h) && h.members.includes(pid));
function hofTeamCrest(h, size){ return `<span class="hof-tcrest" style="width:${size}px;height:${size}px"><img src="${esc(h.teamLogo)}" alt="" loading="lazy"></span>` }
function hofMembersHTML(h, size=24){
  const names = h.members.map(pid=>STORE.players.find(x=>x.id===pid)?.name).filter(Boolean).join(', ');
  return `<span class="hof-mem" title="${esc(names)}" aria-label="${esc(names)}">${h.members.map(pid=>{ const p = STORE.players.find(x=>x.id===pid) || {name:'Player'}; return `<span class="hof-mem-p" title="${esc(p.name)}">${renderAvatar(p, size)}</span>` }).join('')}</span>`;
}
/* A team's crest for a team entry (a friendly won as a team, or a team title with its own logo), else the player's photo. */
function hofAvatar(h, size){
  if(hofIsTeam(h) && isImgSrc(h.teamLogo)) return hofTeamCrest(h, size);
  if(h.team){ const t = STORE.tournaments.find(x=>x.id===h.sourceId); if(t && isFriendly(t)) return frCrest(t, h.teamIdx ?? frTeams(t).findIndex(tm=>tm.name===h.team), size+'px', 'hof-crest') }
  return renderAvatar(hofPlayer(h), size);
}
/* Completed tournaments are saved into the Hall of Fame automatically, once per placing,
   by the first organiser's app that has the live data. */
function syncHofCompleted(){
  if(!isAdmin() || STORE.mode!=='shared' || !STORE.loaded.hof || !STORE.loaded.tournaments) return;
  const add = hofFromTournaments().filter(h=>!h.live).map(({auto, live, ...h})=>({...h, id:uid(), createdAt:new Date().toISOString()}));
  const cur = DB.get('hof'), old = cur.filter(hofOldFriendlyWin);
  if(add.length || old.length) DB.set('hof', cur.filter(h=>!hofOldFriendlyWin(h)).concat(add).sort(hofSort));
}

function visibleTournaments(){ return isAdmin() ? STORE.tournaments : STORE.tournaments.filter(t=>t.status!=='draft') }

/* =========================
   NAVIGATION
   ========================= */
let currentView = 'dashboard';
let currentTournamentId = null;
let currentTab = 'tab-overview';
let countdownInterval = null;
let selectedPlayerFilter = null;
let playerQuery = '';
let tourneyFilter = 'all';

function featuredTournament(){
  const vis = visibleTournaments();
  return vis.find(t=>t.status==='active') || vis.find(t=>t.status==='open') || null;
}

/* Page history for the Back button (and the browser/phone back gesture). */
const NAV_STACK = [];
let navHistoryOK = false;
function navState(){ return {view: currentView, tid: currentTournamentId, tab: currentTab, pid: currentPlayerId} }
function sameState(a, b){ return a.view===b.view && (a.view!=='tournament-detail' || a.tid===b.tid) && (a.view!=='player' || a.pid===b.pid) }
let currentPlayerId = null;
function openPlayer(id){ if(STORE.players.some(p=>p.id===id)) navigate('player', id) }
function goBack(fromPop){
  if(document.getElementById('modal').classList.contains('show')){ closeModal(); return }
  const prev = NAV_STACK.pop();
  if(!prev){ if(currentView!=='dashboard') navigate('dashboard', null, {replace:true}); return }
  if(!fromPop && navHistoryOK){ try{ history.back(); NAV_STACK.push(prev); return }catch{} }
  currentTab = prev.tab;
  navigate(prev.view, prev.view==='player' ? prev.pid : prev.tid, {fromBack:true, tab:prev.tab, y:prev.y||0});
}
window.addEventListener('popstate', ()=>{ if(NAV_STACK.length || document.getElementById('modal').classList.contains('show')) goBack(true) });

function navigate(view, param, opts={}){
  const before = navState();
  // Leaving a completed tournament locks it again.
  if(COMPLETED_OPEN.size && !(view==='tournament-detail' && param===currentTournamentId)) COMPLETED_OPEN.clear();
  if(view==='standings' || view==='fixtures' || view==='bracket'){
    const f = featuredTournament();
    if(!f){ toast('No live or open tournament right now'); view = 'tournaments' }
    else {
      const tabs = availableTabs(f).map(x=>x[0]);
      const want = view==='standings' ? 'tab-standings' : view==='fixtures' ? 'tab-fixtures' : 'tab-knockout';
      if(f.id!==currentTournamentId){ selectedPlayerFilter = null; selectedGroup = null }
      currentTournamentId = f.id;
      currentTab = tabs.includes(want) ? want : (view==='bracket' ? 'tab-overview' : tabs.includes('tab-knockout') ? 'tab-knockout' : 'tab-overview');
      view = 'tournament-detail';
      param = f.id;
    }
  } else if(view==='h2h'){
    // Opening Head to Head starts empty, except when a profile's Compare button picked the first player.
    if(!opts.keep && !opts.fromBack && currentView!=='h2h'){ H2H.a = null; H2H.b = null }
  } else if(view==='player'){
    currentPlayerId = param;
  } else if(view==='tournament-detail'){
    if(opts.tab) currentTab = opts.tab;
    else if(param!==currentTournamentId){ currentTab='tab-overview'; selectedPlayerFilter=null; selectedGroup=null }
    currentTournamentId = param;
  }
  const after = {view, tid: view==='tournament-detail' ? param : null, pid: view==='player' ? param : null};
  if(!opts.fromBack && !opts.replace && STORE.mode!=='pending' && !sameState(before, after)){
    NAV_STACK.push({...before, y: window.scrollY});
    if(NAV_STACK.length>40) NAV_STACK.shift();
    try{ history.pushState({n:NAV_STACK.length}, ''); navHistoryOK = true }catch{ navHistoryOK = false }
  }
  const TOP = ['dashboard','tournaments','players','leaderboard','halloffame','h2h','admin'];
  const dir = opts.fromBack ? 'back' : TOP.includes(view) ? 'swap' : 'fwd';
  const moved = !sameState(before, after) || before.tab!==currentTab;
  if(moved) pageGhost(dir);
  currentView = view;
  toggleSidebar(false);
  window.scrollTo(0,0);
  rerender();
  if(opts.fromBack && opts.y) window.scrollTo(0, opts.y);
  if(moved || !opts.fromBack) playEnter(dir);
}

function setHeader(crumb, title, back){
  document.getElementById('crumb').textContent = crumb;
  document.getElementById('pageTitle').textContent = title;
  const canBack = NAV_STACK.length>0 || (back && currentView!=='dashboard');
  document.getElementById('backSlot').innerHTML = canBack ? `<button type="button" class="btn btn-secondary btn-icon back-btn" onclick="${NAV_STACK.length ? 'goBack()' : back}" aria-label="Go back" title="Go back">${ic('arrow-left',18)}</button>` : '';
}

/* Page change: a picture-only copy of the old page slides out while the new one slides in (a cross-fade).
   The copy has no ids and can't be clicked, so the real page is ready at once. */
function pageGhost(dir){
  const m = document.getElementById('main');
  if(!m || reduceMotion() || !m.firstElementChild || m.getElementsByTagName('*').length > 4000) return;
  document.querySelectorAll('.pg-ghost').forEach(g=>g.remove());
  const r = m.getBoundingClientRect();
  if(r.bottom < 0 || r.top > innerHeight) return;
  const g = m.cloneNode(true);
  g.removeAttribute('id'); g.querySelectorAll('[id]').forEach(x=>x.removeAttribute('id'));
  g.querySelectorAll('input,select,textarea,button,a').forEach(x=>x.setAttribute('tabindex','-1'));
  g.className = 'pg-ghost ' + dir; g.setAttribute('aria-hidden','true'); g.inert = true;
  Object.assign(g.style, {left:r.left+'px', top:r.top+'px', width:r.width+'px'});
  m.parentNode.insertBefore(g, m);
  setTimeout(()=>g.remove(), 220);
}

/* Phone bottom bar: one highlight pill that glides to the tapped tab; the new icon gives a small bounce. */
let navIndAt = null;
function moveNavInd(){
  const nav = document.querySelector('.bottom-nav'); if(!nav) return;
  const item = nav.querySelector('.bn-item.active');
  let ind = nav.querySelector('.bn-ind');
  if(!item || !nav.getClientRects().length){ if(ind) ind.style.opacity = '0'; navIndAt = item ? null : navIndAt; return }
  if(!ind){ ind = document.createElement('span'); ind.className = 'bn-ind'; ind.setAttribute('aria-hidden','true'); nav.prepend(ind); nav.classList.add('has-ind') }
  // Layout positions (offsetLeft/Width) are not thrown off by taps, scaling or page transitions.
  const icon = [...item.querySelectorAll('svg')].find(x=>x.getBoundingClientRect().width>0);
  const ir = item.getBoundingClientRect(), cr = icon ? icon.getBoundingClientRect() : ir;
  const w = Math.max(cr.width, 52), h = Math.max(cr.height, 34);
  const sc = ir.height ? item.offsetHeight / ir.height : 1;
  const x = item.offsetLeft + (item.offsetWidth - w)/2;
  const y = item.offsetTop + ((cr.top - ir.top) + cr.height/2) * sc - h/2;
  const moved = navIndAt!==null && navIndAt!==item.dataset.view;
  ind.classList.toggle('instant', navIndAt===null || reduceMotion());
  ind.style.width = w+'px'; ind.style.height = h+'px';
  ind.style.transform = `translate(${x}px, ${y}px)`; ind.style.opacity = '1';
  if(moved && !reduceMotion()){
    ind.classList.remove('stretch'); void ind.offsetWidth; ind.classList.add('stretch');
  }
  navIndAt = item.dataset.view;
}
addEventListener('resize', ()=>{ navIndAt = null; moveNavInd() });
// Check again once things settle (fonts, page change, coming back to the app), so the pill never stays on the wrong tab.
['pageshow','orientationchange'].forEach(ev=>addEventListener(ev, ()=>{ navIndAt = null; setTimeout(moveNavInd, 60) }));
document.addEventListener('visibilitychange', ()=>{ if(!document.hidden){ navIndAt = null; setTimeout(moveNavInd, 60) } });
document.fonts?.ready?.then(()=>{ navIndAt = null; moveNavInd() });

function renderChrome(){
  document.documentElement.classList.toggle('can-export', isAdmin());   // exports are for organisers only
  renderSiteFoot();
  document.querySelectorAll('[data-mark]').forEach(el=>setHTML(el, communityMark(+el.dataset.mark)));
  try{ const lg = STORE.settings?.logo; if(lg && /^https:/.test(lg) && lg.length<600) localStorage.setItem('mg-logo', lg) }catch{}
  const f = featuredTournament();
  const view = currentView;
  const active = view==='tournament-detail' ? 'tournaments' : view==='player' ? 'players' : view;
  document.body.dataset.view = view;
  document.querySelectorAll('.nav-item, .bn-item').forEach(n=>{
    const on = n.dataset.view===active;
    n.classList.toggle('active', on);
    if(on) n.setAttribute('aria-current','page'); else n.removeAttribute('aria-current');
  });
  moveNavInd(); clearTimeout(window.__navFix); window.__navFix = setTimeout(moveNavInd, 480);
  const card = document.getElementById('sideCard');
  if(card){
    const img = STORE.sidecard?.image;
    card.classList.toggle('has-img', !!img);
    const sideUrl = img ? cssUrl(img) : '';
    if(sideUrl){ if(card.style.getPropertyValue('--side-img')!==sideUrl) card.style.setProperty('--side-img', sideUrl) } else card.style.removeProperty('--side-img');
    const ed = document.getElementById('sideCardEdit'); if(ed) ed.hidden = !isAdmin();
  }
  document.querySelectorAll('[data-cname]').forEach(el=>{ const n = commName(); el.textContent = n; const longest = Math.max(...n.split(/\s+/).map(w=>w.length)); el.classList.toggle('long', longest>8 || n.length>14); el.classList.toggle('xlong', longest>11) });
  document.querySelectorAll('[data-ctag]').forEach(el=>{ el.textContent = commTag(); el.hidden = !commTag() });
  document.title = 'MG Efootball';
  // Tab icon and iPhone home-screen icon follow the community logo straight away.
  const ai = STORE.settings && STORE.settings.appIcons;
  for(const [id, k] of [['appFavicon','32'], ['appTouchIcon','180']]){
    const el = document.getElementById(id), url = ai && isMediaUrl(ai[k]) ? ai[k] : null;
    if(el && url && el.getAttribute('href')!==url) el.setAttribute('href', url);
  }
  updateModeNote();
  const admin = isAdmin();
  const label = admin ? (STORE.owner ? 'Owner' : 'Organiser') : 'Community';
  const sub = admin ? 'Signed in' : 'Organiser sign in';
  document.querySelectorAll('#userChip, [data-userchip]').forEach(chip=>{
    setHTML(chip, `<span class="user-ini">${admin?'AD':'MC'}</span><span class="user-meta"><b>${label}</b><span>${sub}</span></span><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#4A5878" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>`);
    chip.setAttribute('aria-label', `${label}, ${sub}. Open admin panel`);
  });
  renderBell();
}

/* Top-bar search: on the Players page it filters the cards; elsewhere it shows matching players and tournaments. */
function onGlobalSearch(v){
  if(currentView==='players'){ playerQuery = v; closeSearchDrop(); renderPlayers(); return }
  const q = String(v||'').trim().toLowerCase();
  if(!q){ closeSearchDrop(); return }
  const ts = visibleTournaments().filter(t=>String(t.name||'').toLowerCase().includes(q)).slice(0,5);
  const ps = STORE.players.filter(p=>String(p.name||'').toLowerCase().includes(q)).sort((a,b)=>a.name.localeCompare(b.name)).slice(0,6);
  let d = document.getElementById('searchDrop');
  if(!d){ d = document.createElement('div'); d.id = 'searchDrop'; d.className = 'search-drop'; d.setAttribute('role','listbox'); document.querySelector('.search-box')?.appendChild(d) }
  d.innerHTML = (ts.length ? `<div class="sd-h">Tournaments</div>${ts.map(t=>`<button type="button" class="sd-item" onmousedown="event.preventDefault()" onclick="pickSearch('t','${t.id}')">${t.logo ? tournamentLogo(t, 30) : `<span class="sd-code" style="background:${tColor(t)}">${esc(tCode(t))}</span>`}<span class="sd-txt"><b>${esc(t.name)}</b><small>${esc(STATUS_LABEL[t.status]||t.status)} · ${tFormat(t)}</small></span></button>`).join('')}` : '')
    + (ps.length ? `<div class="sd-h">Players</div>${ps.map(p=>`<button type="button" class="sd-item" onmousedown="event.preventDefault()" onclick="pickSearch('p','${p.id}')">${renderAvatar(p, 30)}<span class="sd-txt"><b>${esc(p.name)}</b></span></button>`).join('')}` : '')
    + (!ts.length && !ps.length ? `<div class="sd-empty">No players or tournaments match “${esc(v)}”</div>` : `<button type="button" class="sd-all" onmousedown="event.preventDefault()" onclick="pickSearch('all')">See all players matching “${esc(v)}”</button>`);
  d.classList.add('show');
}
function closeSearchDrop(){ document.getElementById('searchDrop')?.classList.remove('show') }
function pickSearch(kind, id){
  const inp = document.getElementById('globalSearch');
  closeSearchDrop();
  if(kind==='t'){ if(inp) inp.value = ''; navigate('tournament-detail', id) }
  else if(kind==='p'){ if(inp) inp.value = ''; openPlayer(id) }
  else { playerQuery = inp?.value || ''; navigate('players') }
}
function searchKey(e){
  if(e.key==='Escape'){ closeSearchDrop(); e.target.blur() }
  if(e.key==='Enter'){ const first = document.querySelector('#searchDrop.show .sd-item'); if(first){ e.preventDefault(); first.click() } }
}
document.addEventListener('click', e=>{ if(!e.target.closest('.search-box')) closeSearchDrop() });

/* The 3rd place match is always played by the two semi-final losers. If it got out of step (for example a phone on an
   older app version saved a result), it is put right here: on screen for everyone, and saved when an organiser is signed in. */
function healThirdMatches(){
  let fixed = false;
  const check = t => {
    const kb = t.knockoutBracket, m = thirdMatchOf(t);
    if(!m || !kb || kb.length<2 || m.winner || koLegsAny(m)) return false;
    const a = loserOf(kb.at(-2)[0]), b = loserOf(kb.at(-2)[1]);
    if(m.team1===a && m.team2===b) return false;
    m.team1 = a; m.team2 = b; return true;
  };
  STORE.tournaments.forEach(t=>{ if(check(t)) fixed = true });
  if(fixed && isAdmin() && STORE.mode==='shared'){ const all = DB.get('tournaments'); all.forEach(check); DB.sys = true; try{ DB.set('tournaments', all) } finally { DB.sys = false } }
}
/* Live updates redraw the page in place: keep the scroll position, sideways-scrolled rows, open
   sections and the box being typed in, so nothing jumps while someone is reading or typing. */
let lastRenderKey = '';
function captureUI(){
  const main = document.getElementById('main'); if(!main) return null;
  const a = document.activeElement;
  return {
    y: window.scrollY,
    x: [...main.querySelectorAll('.tabs, .adm-tabs, .lbx-wrap, .dt-row, .table-wrap, .ko-scroll, .bracket-wrap, [data-keep-x]')].map(el=>el.scrollLeft),
    open: [...main.querySelectorAll('details')].map(d=>d.open),
    focus: a && a.id && main.contains(a) && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName) ? {id:a.id, v:a.value, s:a.selectionStart, e:a.selectionEnd} : null
  };
}
function restoreUI(k){
  const main = document.getElementById('main'); if(!k || !main) return;
  main.querySelectorAll('.tabs, .adm-tabs, .lbx-wrap, .dt-row, .table-wrap, .ko-scroll, .bracket-wrap, [data-keep-x]').forEach((el,i)=>{ if(k.x[i]) el.scrollLeft = k.x[i] });
  main.querySelectorAll('details').forEach((d,i)=>{ if(k.open[i]) d.open = true });
  if(k.focus){ const el = document.getElementById(k.focus.id); if(el && el!==document.activeElement){ try{ el.value = k.focus.v; el.focus({preventScroll:true}); if(k.focus.s!=null) el.setSelectionRange(k.focus.s, k.focus.e) }catch{} } }
  if(Math.abs(window.scrollY - k.y) > 2) window.scrollTo(0, k.y);
}
function rerender(){
  if(STORE.mode==='pending') return;
  try{ healThirdMatches() }catch(e){ console.warn(e) }
  try{ syncHofCompleted() }catch(e){ console.warn(e) }
  const key = [currentView, currentTournamentId, currentPlayerId, currentTab].join('|');
  const keep = key===lastRenderKey ? captureUI() : null;
  lastRenderKey = key;
  try{ renderView() }finally{ if(keep) restoreUI(keep) }
  if(keep) quietEntrances();
  if(PM_OPEN && document.getElementById('pmWrap')) pmRefresh();
}
/* A live data refresh of the same page redraws it: entrance effects are skipped (loops keep running). */
const ENTRANCES = new Set(['dhRise','dhUp','dhBar','lvGrow','podStep','podIn','podDrop']);
function quietEntrances(){
  const m = document.getElementById('main'); if(!m || !m.getAnimations) return;
  try{ m.getAnimations({subtree:true}).forEach(a=>{ if(ENTRANCES.has(a.animationName) && a.effect?.target?.parentElement!==m) a.finish() }) }catch{}
}
function renderView(){
  const view = currentView;
  if(view==='dashboard') renderDashboard();
  else if(view==='halloffame') renderHallOfFame();
  else if(view==='players') renderPlayers();
  else if(view==='tournaments') renderTournaments();
  else if(view==='tournament-detail') renderTournamentDetail(currentTournamentId);
  else if(view==='leaderboard') renderLeaderboard();
  else if(view==='admin') renderAdmin();
  else if(view==='h2h') renderH2H();
  else if(view==='player') renderPlayerProfile(currentPlayerId);
  renderChrome();
}

/* =========================
   TOAST, MODAL, CONFIRM
   ========================= */
function toast(msg, err=false){
  document.querySelectorAll('.toast').forEach(x=>x.remove());
  const t = document.createElement('div');
  t.className = 'toast' + (err?' error':'');
  t.setAttribute('role','status');
  t.textContent = msg;
  document.body.appendChild(t);
  setTimeout(()=>t.remove(), err ? 4500 : 3000);
}
function openModal(html, size='md'){
  if(AUTO.fn) flushAutoSave();
  const m = document.getElementById('modal');
  const sizeClass = size==='lg'?'modal-lg':size==='xl'?'modal-xl':'';
  m.innerHTML = `<div class="modal ${sizeClass}" role="dialog" aria-modal="true">${html}</div>`;
  m.classList.add('show');
  m.onclick = e=>{ if(e.target===m) closeModal() };
}
/* Every search box gets a clear (×) button once something is typed. */
function addSearchClear(inp){
  if(!inp || inp.dataset.clr) return;
  inp.dataset.clr = '1';
  const wrap = document.createElement('span'); wrap.className = 'sx-wrap';
  inp.parentNode.insertBefore(wrap, inp); wrap.appendChild(inp);
  const b = document.createElement('button');
  b.type = 'button'; b.className = 'sx-clear'; b.setAttribute('aria-label', 'Clear search'); b.tabIndex = -1; b.innerHTML = ic('x', 16);
  b.addEventListener('pointerdown', e=>e.preventDefault());   // keeps the keyboard open
  b.addEventListener('click', ()=>{ inp.value = ''; inp.dispatchEvent(new Event('input', {bubbles:true})); sync(); inp.focus() });
  wrap.appendChild(b);
  const sync = () => wrap.classList.toggle('filled', !!inp.value);
  inp.addEventListener('input', sync); sync();
}
function scanSearchClear(root=document){ root.querySelectorAll?.('input[type="search"]').forEach(addSearchClear) }
new MutationObserver(ms=>{ for(const m of ms) for(const n of m.addedNodes) if(n.nodeType===1){ if(n.matches?.('input[type="search"]')) addSearchClear(n); else scanSearchClear(n) } })
  .observe(document.documentElement, {childList:true, subtree:true});
document.addEventListener('DOMContentLoaded', ()=>scanSearchClear());

/* A confirm window with formatted content (escape anything typed by users before passing it in). */
function confirmHTML(title, bodyHTML, okLabel='Confirm', danger=false){
  return new Promise(res=>{
    if(_confirmResolve){ const r=_confirmResolve; _confirmResolve=null; r(false) }
    openModal(`
      <div class="modal-head"><div class="modal-title">${esc(title)}</div><button class="btn btn-ghost btn-icon" onclick="resolveConfirm(false)" aria-label="Close">${ICON_X}</button></div>
      <div class="modal-body">${bodyHTML}</div>
      <div class="modal-foot"><button class="btn btn-secondary" onclick="resolveConfirm(false)">Cancel</button><button class="btn ${danger?'btn-danger-solid':'btn-primary'}" onclick="resolveConfirm(true)">${esc(okLabel)}</button></div>`);
    _confirmResolve = res;
  });
}
/* "Change this result?": both players with the old score crossed out and the new one. */
function scoreChangeHTML(rows){
  return `<div class="chg">${rows.map(r=>`<div class="chg-row">
      ${r.label ? `<span class="chg-l">${esc(r.label)}</span>` : ''}
      <span class="chg-p">${esc(r.p1)}</span>
      <span class="chg-s"><s>${esc(r.from)}</s>${ic('arrow-right',16)}<b>${esc(r.to)}</b></span>
      <span class="chg-p r">${esc(r.p2)}</span>
    </div>`).join('')}</div>
    <p class="text-sm text-muted" style="margin:12px 0 0">Standings update straight away and the players are told about the new score.</p>`;
}

let _confirmResolve = null;
function closeModal(){
  if(AUTO.fn) flushAutoSave();
  if(FORM_DRAFT.kind){ clearTimeout(FORM_DRAFT.timer); saveFormDraft(); const k = FORM_DRAFT.kind; FORM_DRAFT.kind = null; if(readDraft(k) && currentView==='tournaments') setTimeout(rerender, 0) }
  const mo = document.getElementById('modal');
  if(mo.classList.contains('show') && !reduceMotion()){
    // A faded copy plays the closing animation; the real window is gone at once, so code that reopens it is not affected.
    const ghost = mo.cloneNode(true);
    ghost.removeAttribute('id'); ghost.querySelectorAll('[id]').forEach(x=>x.removeAttribute('id'));
    ghost.classList.add('ghost'); ghost.setAttribute('aria-hidden','true'); ghost.onclick = null;
    queueMicrotask(()=>{ if(mo.classList.contains('show')) return; document.body.appendChild(ghost); setTimeout(()=>ghost.remove(), 260) });
  }
  mo.classList.remove('show');
  if(_confirmResolve){ const r=_confirmResolve; _confirmResolve=null; r(false) }
}
function resolveConfirm(v){ const r=_confirmResolve; _confirmResolve=null; closeModal(); if(r) r(v) }
function confirmDialog(title, message, okLabel='Confirm'){
  return new Promise(res=>{
    if(_confirmResolve){ const r=_confirmResolve; _confirmResolve=null; r(false) }
    openModal(`
      <div class="modal-head"><div class="modal-title">${esc(title)}</div><button class="btn btn-ghost btn-icon" onclick="resolveConfirm(false)" aria-label="Close">${ICON_X}</button></div>
      <div class="modal-body"><p class="confirm-text">${esc(message)}</p></div>
      <div class="modal-foot"><button class="btn btn-secondary" onclick="resolveConfirm(false)">Cancel</button><button class="btn btn-danger-solid" onclick="resolveConfirm(true)">${esc(okLabel)}</button></div>
    `);
    _confirmResolve = res;
  });
}
document.addEventListener('keydown', e=>{ if(e.key==='Escape' && document.getElementById('modal').classList.contains('show')) closeModal() });

/* =========================
   COUNTDOWN TIMER
   ========================= */
function startCountdown(targetDateTime, elementId){
  if(countdownInterval) clearInterval(countdownInterval);
  const target = new Date(targetDateTime).getTime();
  if(isNaN(target)) return;
  function update(){
    const el = document.getElementById(elementId);
    if(!el){ clearInterval(countdownInterval); return }
    const diff = target - Date.now();
    if(diff > 0){
      const days=Math.floor(diff/864e5), hours=Math.floor(diff%864e5/36e5), mins=Math.floor(diff%36e5/6e4), secs=Math.floor(diff%6e4/1e3);
      el.innerHTML = `
        <div class="countdown-timer">
          <div class="countdown-unit"><div class="countdown-num">${days}</div><div class="countdown-txt">Days</div></div>
          <div class="countdown-unit"><div class="countdown-num">${String(hours).padStart(2,'0')}</div><div class="countdown-txt">Hours</div></div>
          <div class="countdown-unit"><div class="countdown-num">${String(mins).padStart(2,'0')}</div><div class="countdown-txt">Minutes</div></div>
          <div class="countdown-unit"><div class="countdown-num">${String(secs).padStart(2,'0')}</div><div class="countdown-txt">Seconds</div></div>
        </div>
        <div class="countdown-status upcoming">Until kick-off</div>`;
    } else {
      const el2 = -diff, hours=Math.floor(el2/36e5), mins=Math.floor(el2%36e5/6e4);
      el.innerHTML = `
        <div class="countdown-timer">
                    <div class="countdown-unit"><div class="countdown-num">${hours}</div><div class="countdown-txt">Hours in</div></div>
          <div class="countdown-unit"><div class="countdown-num">${String(mins).padStart(2,'0')}</div><div class="countdown-txt">Minutes</div></div>
        </div>
        <div class="countdown-status live">● Live now</div>`;
    }
  }
  update();
  countdownInterval = setInterval(update, 1000);
}

/* =========================
   FILE SAVING & PNG / PDF EXPORT
   ========================= */
async function saveFile(filename, data){
  const blob0 = data instanceof Blob ? data : new Blob([data], {type: /\.json$/.test(filename) ? 'application/json' : 'application/octet-stream'});
  if(isStandalone() && navigator.canShare){
    try{
      const file = new File([blob0], filename, {type: blob0.type || 'application/octet-stream'});
      if(navigator.canShare({files:[file]})){ await navigator.share({files:[file], title:filename}); return }
    }catch(e){ if(e && e.name==='AbortError') return }
  }
  const blob = data instanceof Blob ? data : new Blob([data]);
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a'); a.href = url; a.download = filename;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(()=>URL.revokeObjectURL(url), 2000);
  toast('Downloaded ' + filename);
}

/* Exports render a dedicated off-screen "sheet" at its natural size, so the whole
   bracket / every fixture / every group fits in the image, with both logos in the header. */
function sheetHeader(t, title, subtitle){
  return `<div class="xs-head">
    ${t && t.logo && isImgSrc(t.logo) ? `<span class="xs-tlogo"><img src="${esc(t.logo)}"${imgAttrs(t.logo)} alt=""></span>` : ''}
    <div class="xs-titles">
      <div class="xs-kicker">${esc(commFull().toUpperCase())}</div>
      <div class="xs-title">${esc(title)}</div>
      ${subtitle ? `<div class="xs-sub">${subtitle}</div>` : ''}
    </div>
    <span class="xs-clogo">${communityMark(64)}</span>
  </div>`;
}
const SOCIALS = [
  {network:'Facebook', handle:'EFootball Mobile Milandhoo', url:'https://www.facebook.com/search/top?q=EFootball%20Mobile%20Milandhoo', icon:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M14.5 8H13a2 2 0 0 0-2 2v11M8.5 13h6"/></svg>'},
  {network:'Instagram', handle:'@efootball.milandhoo', url:'https://www.instagram.com/efootball.milandhoo/', icon:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="0.6" fill="currentColor"/></svg>'}
];
/* Slim one-line footer for every export: socials on the left, export date on the right. */
function sheetFoot(page, pages){
  return `<div class="xs-fbar">
    <span class="xs-fbar-follow">Follow us</span>
    ${SOCIALS.map(x=>`<span class="xs-fbar-social">${x.icon}<b>${esc(x.handle)}</b></span>`).join('')}
    <span class="xs-fbar-date">Exported ${fmtDateTime(new Date())}${pages>1 ? ` · Page ${page} of ${pages}` : ''}</span>
  </div>`;
}
/* Names typed into forms: no spaces at the ends and never two in a row. */
const cleanText = v => String(v ?? '').replace(/\s+/g, ' ').trim();
function chunk(arr, n){ const out = []; for(let i=0;i<arr.length;i+=n) out.push(arr.slice(i,i+n)); return out.length ? out : [[]] }
/* Saves several pages one after another; each page is its own JPEG. */
/* Set markup only when it changed, so pictures and focus aren't reset on every live update. */
function setHTML(el, html){ if(el && el._html!==html){ el.innerHTML = html; el._html = html } }
function renderSiteFoot(){
  const el = document.getElementById('siteFoot');
  if(!el) return;
  const soc = [...SOCIALS.map(x=>({...x, key:x.network.toLowerCase(), what: x.network==='Facebook' ? 'News and match posts' : 'Photos and highlights'})), {network:'Telegram', key:'telegram', handle:'@MGefootballbot', what:'Fixtures, results and reminders', url:TG_BOT_LINK, icon:TG_SVG}];
  setHTML(el, `
    <div class="sf5">
      <div class="sf-center">
        <div class="sf4-brand sf-brand2">${communityMark(52)}<b>${esc(commName())}</b><span>Play · Compete · Belong</span></div>
      </div>
      <section class="sf5-soc" aria-labelledby="sfFollow">
        <h2 id="sfFollow" class="sf5-h">Follow the community</h2>
        <div class="sf5-grid">${soc.map(x=>`<a class="sf5-card" href="${x.url}" target="_blank" rel="noopener noreferrer">
          <span class="sf5-ic ${x.key}">${x.icon}</span>
          <span class="sf5-txt"><b>${x.network}</b><span>${esc(x.handle)}</span><small>${x.what}</small></span>
          <span class="sf5-go" aria-hidden="true">${ic('external-link',16)}</span>
        </a>`).join('')}</div>
      </section>
    </div>
    <div class="sf4-base"><span>© ${new Date().getFullYear()} ${esc(commName())}</span><span>Results update live</span></div>`);
}

function buildSheet(html, width){
  const sheet = document.createElement('div');
  sheet.className = 'xs';
  sheet.style.width = width ? width+'px' : 'max-content';
  sheet.innerHTML = String(html).replace(/\sloading="lazy"/g, '');
  sheet.querySelectorAll('.no-export').forEach(x=>x.remove());
  // Pictures from another site (logos, photos): ask for them with CORS, under a fresh address. Safari reuses a
  // cached copy fetched without CORS otherwise, and the export then fails or loses the picture.
  sheet.querySelectorAll('img').forEach(img=>{
    const src = img.getAttribute('src') || '';
    if(/^https?:/i.test(src) && !src.startsWith(location.origin)){ img.crossOrigin = 'anonymous'; img.src = src + (src.includes('?') ? '&' : '?') + 'xs=1' }
  });
  const host = document.createElement('div');
  host.className = 'xs-host';
  host.appendChild(sheet);
  document.body.appendChild(host);
  return {host, sheet};
}
async function sheetReady(sheet){
  await Promise.all([...sheet.querySelectorAll('img')].map(img=>img.decode ? img.decode().catch(()=>{}) : null));
  if(document.fonts && document.fonts.ready) await document.fonts.ready;
}
const EXPORT_SCALE = 2;
/* Exports are always light, whatever theme the app is in (the copy html2canvas draws is switched to light). */
const exportBg = ()=> '#EEF2F8';
function sheetCanvas(sheet, W, H, scale, bg){
  const host = sheet.closest('.xs-host');
  // html2canvas copies the page before drawing; copy only this poster (the rest of the app is large and slow on phones).
  const skip = el => el.parentElement===document.body && el!==host && !/^(STYLE|LINK|SCRIPT)$/.test(el.tagName);
  return html2canvas(sheet, { backgroundColor:bg || exportBg(), scale, useCORS:true, allowTaint:false, imageTimeout:20000, logging:false, width:W, height:H, windowWidth:Math.max(W+40, 1280), windowHeight:H+40, ignoreElements:skip, onclone:doc=>{ doc.documentElement.dataset.theme = 'light' } });
}
async function captureSheet(sheet, filename, W, H, scale){
  const canvas = await sheetCanvas(sheet, W, H, scale);
  const blob = await new Promise(r=>canvas.toBlob(r, 'image/png'));
  if(!blob) throw new Error('empty');
  await saveFile(`${filename}.png`, blob);
}
/* Hands finished export files to the person.
   Phones: a "ready" card whose button opens the share sheet (Save Image / Save to Files / WhatsApp…) with every page at once.
   Computers: each file downloads in turn. */
const isPhoneLike = ()=>{ try{ return window.matchMedia('(pointer:coarse)').matches }catch{ return false } };
function downloadBlob(blob, name){
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a'); a.href = url; a.download = name; a.rel = 'noopener';
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(()=>URL.revokeObjectURL(url), 60000);
}
async function downloadAll(files){
  for(let i=0;i<files.length;i++){ downloadBlob(files[i].blob, files[i].name); if(i<files.length-1) await new Promise(r=>setTimeout(r, 700)) }
  toast(files.length>1 ? `Downloaded ${files.length} files` : `Downloaded ${files[0].name}`);
}
let READY_FILES = [];
async function deliverFiles(files){
  if(!files.length) return;
  const asFiles = files.map(f=>new File([f.blob], f.name, {type: f.blob.type || 'application/octet-stream'}));
  let canShare = false;
  try{ canShare = !!(navigator.canShare && navigator.canShare({files:asFiles})) }catch{ canShare = false }
  if(!(isPhoneLike() && canShare)){ await downloadAll(files); return }
  READY_FILES = files;
  const imgs = files.filter(f=>/^image\//.test(f.blob.type));
  const thumbs = imgs.slice(0, 6).map(f=>`<img src="${URL.createObjectURL(f.blob)}" alt="">`).join('');
  const isPdf = /pdf/.test(files[0].blob.type);
  openModal(`
    <div class="modal-head"><div class="modal-title">${isPdf ? 'PDF ready' : files.length>1 ? `${files.length} images ready` : 'Image ready'}</div><button type="button" class="btn btn-ghost btn-icon" onclick="closeModal()" aria-label="Close">${ICON_X}</button></div>
    <div class="modal-body" style="display:flex;flex-direction:column;gap:14px">
      ${thumbs ? `<div class="ready-thumbs">${thumbs}</div>` : `<div class="ready-file">${esc(files[0].name)}</div>`}
      <div class="text-sm text-muted">${isPdf ? 'Tap Save or share, then choose <b>Save to Files</b>, or send it straight to WhatsApp, Viber or Telegram.' : 'Tap Save or share, then choose <b>Save Image</b> (iPhone) or <b>Save</b> to keep them in your photos, or send them straight to WhatsApp, Viber or Telegram.'}</div>
    </div>
    <div class="modal-foot">
      <button type="button" class="btn btn-secondary" onclick="downloadAll(READY_FILES)">Download instead</button>
      <button type="button" class="btn btn-primary" onclick="shareReadyFiles()">Save or share</button>
    </div>`);
}
async function shareReadyFiles(){
  const asFiles = READY_FILES.map(f=>new File([f.blob], f.name, {type: f.blob.type || 'application/octet-stream'}));
  try{ await navigator.share({files:asFiles}); closeModal() }
  catch(e){ if(e && e.name==='AbortError') return; await downloadAll(READY_FILES); closeModal() }
}

/* Asks whether to save the export as images or as one PDF. */
/* Exports are Facebook post size (1080 × 1350); the only choice is PNG images or one PDF. */
function chooseExportFormat(pages){
  return new Promise(resolve=>{
    let done = false;
    const finish = v=>{ if(done) return; done = true; window.__exportPick = null; closeModal(); resolve(v) };
    const scopes = EXPORT_CTX.scopes; EXPORT_CTX.scopes = null;
    const groups = EXPORT_CTX.groups; EXPORT_CTX.groups = null;
    let scope = scopes ? scopes[0].id : null;
    const sel = {}; (groups||[]).forEach(g=>{ sel[g.key] = g.value ?? g.options[0].id });
    // Groups that don't apply to the chosen poster are hidden (e.g. year for League champions).
    const syncGroups = () => document.querySelectorAll('.export-group[data-hide]').forEach(el=>{ el.hidden = el.dataset.hide===sel.what });
    window.__exportSel = (key, id, el)=>{ sel[key] = id; el.parentNode.querySelectorAll('button').forEach(b=>{ b.classList.toggle('on', b===el); b.setAttribute('aria-pressed', b===el) }); syncGroups() };
    window.__exportScope = (id, el)=>{ scope = id; el.parentNode.querySelectorAll('button').forEach(b=>b.classList.toggle('on', b===el)) };
    window.__exportPick = v => finish(v ? {...v, scope, sel: groups ? {...sel} : null} : v);
    openModal(`
      <div class="modal-head"><div class="modal-title">Export</div><button type="button" class="btn btn-ghost btn-icon" onclick="__exportPick&&__exportPick(null)" aria-label="Close">${ICON_X}</button></div>
      <div class="modal-body" style="display:flex;flex-direction:column;gap:12px">
        ${(groups||[]).map(g=>`<div class="export-group"${g.hide ? ` data-hide="${g.hide}"${sel.what===g.hide ? ' hidden' : ''}` : ''}><div class="export-group-l">${esc(g.label)}</div><div class="export-scope" role="group" aria-label="${esc(g.label)}">${g.options.map(o=>`<button type="button" class="${sel[g.key]===o.id?'on':''}" aria-pressed="${sel[g.key]===o.id}" onclick="__exportSel('${g.key}','${o.id}', this)">${esc(o.label)}</button>`).join('')}</div></div>`).join('')}
        ${scopes ? `<div class="export-scope" role="group" aria-label="What to export">${scopes.map((o,i)=>`<button type="button" class="${i?'':'on'}" onclick="__exportScope('${o.id}', this)">${esc(o.label)}</button>`).join('')}</div>` : ''}
        <div class="text-sm text-muted">Facebook post size, 1080 × 1350, with large text that's easy to read in the feed.</div>
        <div class="export-choice">
          <button type="button" class="export-option" onclick="__exportPick&&__exportPick({format:'png'})">${ICON.image}<b>Images (PNG)</b><span>One image per page. Post several together as a swipeable album.</span></button>
          <button type="button" class="export-option" onclick="__exportPick&&__exportPick({format:'pdf'})"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/></svg><b>PDF document</b><span>All pages in one file, for printing or sending as a file.</span></button>
        </div>
      </div>`);
    const ov = document.getElementById('modal');
    const prev = ov.onclick; ov.onclick = e=>{ if(e.target===ov) finish(null); else if(prev) prev(e) };
  });
}
async function renderSheet(html, width, filename){ return renderSheets([html], width, filename) }
/* Every page of one export gets the same width, height and resolution; the footer sits at the bottom. */
async function renderSheets(pages, width, base){
  const ready = ensureHtml2canvas();
  let format, fb = false;
  const myRerun = EXPORT_CTX.rerun; EXPORT_CTX.rerun = null;
  if(EXPORT_CTX.preset){ ({format, fb} = EXPORT_CTX.preset) }
  else {
    const pick = await chooseExportFormat(pages.length);
    if(!pick) return;
    format = pick.format; fb = true; EXPORT_CTX.scope = pick.scope || null;
    // Facebook size: rebuild this export with its Facebook layout.
    if(fb && myRerun){
      const rerun = myRerun;
      EXPORT_CTX.fb = true; EXPORT_CTX.preset = {format, fb:true};
      try{ return await rerun() } finally { EXPORT_CTX.fb = false; EXPORT_CTX.preset = null; EXPORT_CTX.scope = null }
    }
  }
  if(fb) return renderFbSheets(pages, width, base, format, ready);
  const pdfReady = format==='pdf' ? ensureJsPDF() : null;
  if(typeof html2canvas !== 'function'){ toast('Preparing export…'); await ready }
  if(typeof html2canvas !== 'function'){ toast('Export is unavailable right now. Check your connection and try again.', true); return }
  if(pdfReady && !(await pdfReady)){ toast('PDF export is unavailable right now. Check your connection and try again.', true); return }
  toast(pages.length>1 ? `Generating ${pages.length} pages…` : (format==='pdf' ? 'Generating PDF…' : 'Generating image…'));
  const built = pages.map(html=>buildSheet(html, width));
  try{
    for(const b of built) await sheetReady(b.sheet);
    const W = Math.ceil(Math.max(...built.map(b=>b.sheet.scrollWidth)));
    built.forEach(b=>{ b.sheet.style.width = W+'px' });
    const H = Math.ceil(Math.max(...built.map(b=>b.sheet.scrollHeight)));
    built.forEach(b=>{ b.sheet.style.height = H+'px' });
    const scale = Math.max(1, Math.min(EXPORT_SCALE, 15000 / Math.max(W, H)));
    if(format==='pdf'){
      const pdf = new window.jspdf.jsPDF({orientation: W>H ? 'landscape' : 'portrait', unit:'px', format:[W, H], hotfixes:['px_scaling'], compress:true});
      for(let i=0;i<built.length;i++){
        if(built.length>1) toast(`Generating page ${i+1} of ${built.length}…`);
        const canvas = await sheetCanvas(built[i].sheet, W, H, scale);
        if(i>0) pdf.addPage([W, H], W>H ? 'landscape' : 'portrait');
        pdf.addImage(canvas.toDataURL('image/jpeg', 0.92), 'JPEG', 0, 0, W, H, undefined, 'FAST');
      }
      await deliverFiles([{name:`${base}.pdf`, blob:pdf.output('blob')}]);
    } else {
      const files = [];
      for(let i=0;i<built.length;i++){
        if(built.length>1) toast(`Generating page ${i+1} of ${built.length}…`);
        const canvas = await sheetCanvas(built[i].sheet, W, H, scale);
        const blob = await new Promise(res=>canvas.toBlob(res, 'image/png'));
        if(!blob) throw new Error('empty');
        files.push({name:`${built.length>1 ? `${base}_page${i+1}` : base}.png`, blob});
      }
      await deliverFiles(files);
    }
  }catch(e){ console.error(e); toast('Export failed. Try again.', true) }
  finally{ built.forEach(b=>b.host.remove()) }
}

function exportStandingsSheet(t){
  const isLeague = t.format==='league';
  const q = isLeague ? 1 : t.qualifyPerGroup;
  // League: one table. Groups: the selected group, or every group on its own page when "All" is selected.
  const cur = isLeague ? '*' : (currentGroup(t) || '*');
  const groups = (t.groupData || []).filter(g=>cur==='*' || g.name===cur);
  if(!groups.length){ toast('No standings to export yet', true); return }
  const dl = t.groupDeadline ? `<div class="xs-deadline ${deadlineMsOf(t.groupDeadline)<Date.now()?'passed':''}"><span class="xs-deadline-icon">${ICON.calendar}</span><div><div class="xs-deadline-label">${isLeague?'League deadline':'Group stage deadline'}</div><div class="xs-deadline-date">${fmtDateTime(t.groupDeadline)}</div></div><div class="xs-deadline-note">${deadlineMsOf(t.groupDeadline)<Date.now()?'Deadline passed · unplayed matches counted as 0-0 draws':'Unplayed matches after this count as 0-0 draws'}</div></div>` : '';
  // While the stage is still being played the export shows current standings only: no qualifying marks or legend.
  const stageOver = g => t.deadlineProcessed || (t.fixtures||[]).filter(f=>isLeague || f.group===g.name).every(f=>hasScore(f.score1)&&hasScore(f.score2));
  const legend = `<div class="xs-legend"><span class="q-chip">Q</span> ${isLeague?'League leader':`Qualifies for the knockout stage (top ${q} per group)`}</div>`;
  const pages = groups.map((g, i)=>{
    const over = stageOver(g);
    const body = `<div class="xs-grid" style="grid-template-columns:repeat(1, 640px)"><div class="xs-card">${isLeague?'':`<div class="xs-card-title">Group ${esc(g.name)}</div>`}${standingsTable(t, g, over ? q : 0)}</div></div>`;
    const sub = `${isLeague?'League table':`Group ${esc(g.name)} ${over?'final standings':'current standings'}`} · as of ${fmtDate(new Date())}${t.groupDeadline?` · Deadline ${fmtDateTime(t.groupDeadline)}`:''}`;
    return sheetHeader(t, t.name, sub) + dl + body + (over ? legend : '') + sheetFoot(i+1, groups.length);
  });
  return renderSheets(pages, null, `${slug(t.name)}_standings${isLeague || cur==='*' ? '' : '_group_'+slug(cur)}`);
}

function fixtureLine(t, f){
  const done = hasScore(f.score1) && hasScore(f.score2);
  const w1 = done && f.score1>f.score2, w2 = done && f.score2>f.score1;
  return `<div class="xf">
    <span class="xf-md">MD${f.matchday||'–'}</span>
    <span class="xf-a ${w1?'w':''}">${esc(playerName(f.team1))}</span>
    <span class="xf-score ${done?'':'pending'}">${done?`${f.score1} – ${f.score2}`:'vs'}</span>
    <span class="xf-b ${w2?'w':''}">${esc(playerName(f.team2))}</span>
  </div>`;
}
const MATCHDAYS_PER_PAGE = 3;
/* Fixtures export: every group on its own pages (or just the selected group), 3 matchdays per page. */
function exportFixturesSheet(t){
  EXPORT_CTX.scopes = [{id:'all', label:'All fixtures'}, {id:'pending', label:'Not played'}];
  const fx = t.fixtures || [];
  const done = f=>hasScore(f.score1)&&hasScore(f.score2);
  const dl = t.groupDeadline ? ` · Deadline ${fmtDateTime(t.groupDeadline)}` : '';
  const isLeague = t.format==='league';
  const cur = isLeague ? '*' : (currentGroup(t) || '*');
  const blocks = isLeague ? [{name:null, rows:fx}] : (t.groupData||[]).filter(g=>cur==='*' || g.name===cur).map(g=>({name:g.name, rows:fx.filter(f=>f.group===g.name)}));
  const parts = [];
  blocks.forEach(b=>{
    const mds = [...new Set(b.rows.map(f=>f.matchday))].sort((x,y)=>x-y);
    chunk(mds, MATCHDAYS_PER_PAGE).forEach(set=>{ if(set.length) parts.push({...b, mds:set}) });
  });
  if(!parts.length){ toast('No fixtures to export yet', true); return }
  const pages = parts.map((pt, i)=>{
    const mdLabel = pt.mds.length>1 ? `Matchdays ${pt.mds[0]}–${pt.mds.at(-1)}` : `Matchday ${pt.mds[0]}`;
    const body = `<div class="xs-grid" style="grid-template-columns:repeat(1, 600px)"><div class="xs-card">
      <div class="xs-card-title">${pt.name ? `Group ${esc(pt.name)} · ` : ''}${mdLabel}</div>
      ${pt.mds.map(md=>`<div class="xs-md">Matchday ${md}</div>${pt.rows.filter(f=>f.matchday===md).map(f=>fixtureLine(t,f)).join('')}`).join('')}
    </div></div>`;
    const sub = `${pt.name ? `Group ${esc(pt.name)} · ` : ''}${mdLabel} · Fixtures &amp; results · ${pt.rows.filter(done).length} of ${pt.rows.length} played${dl}`;
    return sheetHeader(t, t.name, sub) + body + sheetFoot(i+1, parts.length);
  });
  return renderSheets(pages, null, `${slug(t.name)}_fixtures${cur==='*' ? '' : '_group_'+slug(cur)}`);
}

function bracketHTML(t, admin){
  const rounds = t.knockoutBracket || [];
  const final = rounds.at(-1)?.[0];
  const multi = koLegCount(t.knockoutFormat)>1 || koLegCount(finalFmt(t))>1;
  const cur = rounds.findIndex(r=>r.some(m=>m && !m.isBye && m.team1 && m.team2 && !m.winner));
  return `<div class="bracket ${Object.values(t.rules?.roundDeadlines||{}).some(Boolean)?'has-dl':''}">
    ${rounds.map((round,ri)=>`
      <div class="bracket-round ${multi?'multi':''} ${ri===cur?'is-current':''}">
        <div class="bracket-round-title">${esc(roundTitle(round, ri))}${(t.rules?.roundDeadlines||{})[round[0]?.round] ? `<span class="round-dl">Deadline ${fmtShort(t.rules.roundDeadlines[round[0].round])} ${cdInline(t.rules.roundDeadlines[round[0].round])}</span>` : ''}</div>
        ${round.map(m=>`
          <div class="bracket-match ${m.isBye?'bye':''} ${!m.team1||!m.team2?'pending':''} ${koLastCls(t, m, ri)}">
            <div class="bracket-match-title"><b class="ko-code">${esc(koCode(t, m))}</b>${koTag(m) ? ` · ${esc(koTag(m))}` : ''}</div>
            ${koMatchBody(t, m, playerName)}
            ${admin && t.status==='active' && !m.isBye && m.team1 && m.team2 && !scoreTabAvailable(t) ? `<button type="button" class="btn btn-sm" onclick="openKnockoutMatchModal('${t.id}',${ri},'${m.id}')">${m.winner?'Edit result':'Enter result'}</button>`:''}
          </div>`).join('')}
      </div>`).join('')}
    <div class="bracket-champion">
      <div class="trophy-disc">${ICON.cup.replace('width="36" height="36"','width="56" height="56"')}</div>
      <b>Champion</b>
      <span>${final?.winner ? esc(playerName(final.winner)) : 'TBD'}</span>
      ${thirdMatchOf(t) ? `<div class="bc-third">${medalHTML('bronze','3',26)}<div><small>3rd place</small><b>${thirdMatchOf(t).winner ? esc(playerName(thirdMatchOf(t).winner)) : 'TBD'}</b></div></div>` : ''}
    </div>
  </div>`;
}
function exportBracketSheet(t){
  if(bcRounds(t)) EXPORT_CTX.scopes = [{id:'chart', label:'Bracket chart'}, {id:'rounds', label:'Round by round'}];
  const body = `<div class="xs-card xs-bracket">${bracketHTML(t, false)}</div>`;
  return renderSheet(sheetHeader(t, t.name, `Knockout bracket · ${koFmtLabel(t)}`) + body + sheetFoot(), null, `${slug(t.name)}_bracket`);
}

function exportRoundAsJPEG(tid, roundIndex, only){
  if(!isAdmin()){ toast('Only organisers can export', true); return }
  const t = STORE.tournaments.find(x=>x.id===tid);
  const full = t?.knockoutBracket?.[roundIndex];
  if(!full){ toast('Round not found', true); return }
  const round = roundPart(full, only);
  if(!round.length){ toast('Match not found', true); return }
  const cols = round.length>1 ? 2 : 1;
  const body = `<div class="xs-grid" style="grid-template-columns:repeat(${cols}, 400px)">
    ${round.map(m=>`<div class="xs-card bracket-match ${m.isBye?'bye':''} ${!m.team1||!m.team2?'pending':''}" style="padding:0">
      <div class="bracket-match-title"><b class="ko-code">${esc(koCode(t, m))}</b>${koTag(m) ? ` · ${esc(koTag(m))}` : ''}</div>
      ${koMatchBody(t, m, playerName)}
    </div>`).join('')}
  </div>`;
  const rdl = (t.rules?.roundDeadlines||{})[full[0]?.round];
  return renderSheet(sheetHeader(t, t.name, `${esc(ONLY_TITLE[only] || roundTitle(full, roundIndex))} · ${koLabel(koFmt(t, round[0]))}${rdl?` · Deadline ${fmtDateTime(rdl)}`:''}`) + body + sheetFoot(), null, `${slug(t.name)}_${slug(ONLY_TITLE[only] || roundTitle(full, roundIndex))}`);
}

function exportGenericSheet(el, t, title, subtitle, filename){
  const c = el.cloneNode(true);
  c.querySelectorAll('.no-export,.export-header').forEach(x=>x.remove());
  c.removeAttribute('id');
  c.querySelectorAll('[id]').forEach(x=>x.removeAttribute('id'));
  const width = Math.max(760, Math.ceil(el.scrollWidth) + 80);
  return renderSheet(sheetHeader(t, title, subtitle) + `<div class="xs-card">${c.innerHTML}</div>` + sheetFoot(), width, filename);
}

function exportAsJPEG(elementId, filename){
  if(!isAdmin()){ toast('Only organisers can export', true); return }
  const t = currentView==='tournament-detail' ? STORE.tournaments.find(x=>x.id===currentTournamentId) : null;
  if(t && elementId==='standingsExport') return exportStandingsSheet(t);
  if(t && elementId==='fixturesExport') return exportFixturesSheet(t);
  if(t && elementId==='bracketExport') return exportBracketSheet(t);
  const el = document.getElementById(elementId);
  if(!el){ toast('Nothing to export', true); return }
  if(elementId==='playerFixturesExport') return exportPlayerFixturesSheet(t, document.getElementById('pv_select')?.value, filename);
  if(elementId==='leaderboardExport') return exportLeaderboardSheet();
  return exportLeaderboardSheet();
}

/* =========================
   IMAGE CROPPER (drag to reposition, slider/wheel to zoom)
   Used for player photos (circle), tournament + community logos (rounded square).
   ========================= */
const CROP = {};
const CROP_STAGE = 240;

function readImageFile(file, maxSide){
  return new Promise((resolve, reject)=>{
    if(!file || !file.type.startsWith('image/')){ reject(new Error('type')); return }
    const reader = new FileReader();
    reader.onload = e=>{
      const img = new Image();
      img.onload = ()=>{
        const scale = Math.min(1, maxSide / Math.max(img.width, img.height));
        const w = Math.max(1, Math.round(img.width*scale)), h = Math.max(1, Math.round(img.height*scale));
        const c = document.createElement('canvas'); c.width = w; c.height = h;
        c.getContext('2d').drawImage(img, 0, 0, w, h);
        const keepAlpha = /png|gif|webp|svg/.test(file.type);
        resolve({src: c.toDataURL(keepAlpha ? 'image/png' : 'image/jpeg', 0.86), w: img.naturalWidth || img.width, h: img.naturalHeight || img.height});
      };
      img.onerror = ()=>reject(new Error('read'));
      img.src = e.target.result;
    };
    reader.onerror = ()=>reject(new Error('read'));
    reader.readAsDataURL(file);
  });
}

/* key: element id prefix; opts: {shape:'circle'|'square', fit:'cover'|'contain', out:px} */
const stageW = st => CROP_STAGE;
const stageH = st => CROP_STAGE / (st.opts.aspect || 1);
function mountCropper(key, src, opts, saved){
  const host = document.getElementById(key + 'Crop');
  if(!host) return;
  const aspect = opts.aspect || 1;
  host.innerHTML = `
    <div class="crop-stage ${opts.shape}" id="${key}Stage" title="Drag to reposition" style="${aspect!==1?`aspect-ratio:${aspect};`:''}">
      <canvas width="${CROP_STAGE*2}" height="${Math.round(CROP_STAGE*2/aspect)}" id="${key}Canvas" aria-label="Image preview. Drag to reposition."></canvas>
    </div>
    <div class="crop-controls">
      <label class="form-label" for="${key}Zoom" style="margin:0">Zoom</label>
      <input type="range" id="${key}Zoom" min="${opts.fit==='contain'?0.5:1}" max="4" step="0.01" value="${saved?.zoom ?? 1}" aria-label="Zoom">
      <button type="button" class="btn btn-ghost btn-sm" onclick="resetCropper('${key}')">Reset</button>
    </div>
    <div class="text-xs text-muted">Drag the picture to adjust what shows. Use the slider or scroll to zoom.</div>`;
  const img = new Image();
  const st = CROP[key] = {src, img, opts, zoom: saved?.zoom ?? 1, x: saved?.x ?? 0, y: saved?.y ?? 0, ready:false};
  img.onload = ()=>{ st.ready = true; clampCrop(st); drawCrop(key) };
  if(/^https?:/.test(src)) img.crossOrigin = 'anonymous';
  img.src = src;
  const stage = document.getElementById(key+'Stage');
  let drag = null;
  stage.addEventListener('pointerdown', e=>{ drag = {x:e.clientX, y:e.clientY, ox:st.x, oy:st.y}; stage.setPointerCapture(e.pointerId); stage.classList.add('dragging') });
  stage.addEventListener('pointermove', e=>{
    if(!drag) return;
    const k = stageW(st) / stage.getBoundingClientRect().width;
    st.x = drag.ox + (e.clientX-drag.x)*k; st.y = drag.oy + (e.clientY-drag.y)*k;
    clampCrop(st); drawCrop(key);
  });
  const end = ()=>{ drag = null; stage.classList.remove('dragging') };
  stage.addEventListener('pointerup', end); stage.addEventListener('pointercancel', end);
  stage.addEventListener('wheel', e=>{ e.preventDefault(); setCropZoom(key, st.zoom * (e.deltaY<0 ? 1.06 : 1/1.06)) }, {passive:false});
  document.getElementById(key+'Zoom').addEventListener('input', e=>setCropZoom(key, parseFloat(e.target.value)));
}
function baseScale(st){
  const w = st.img.naturalWidth, h = st.img.naturalHeight, W = stageW(st), H = stageH(st);
  return st.opts.fit==='contain' ? Math.min(W/w, H/h) : Math.max(W/w, H/h);
}
function clampCrop(st){
  if(!st.ready) return;
  const s = baseScale(st)*st.zoom, w = st.img.naturalWidth*s, h = st.img.naturalHeight*s;
  const mx = Math.abs(w-stageW(st))/2, my = Math.abs(h-stageH(st))/2;
  st.x = Math.max(-mx, Math.min(mx, st.x));
  st.y = Math.max(-my, Math.min(my, st.y));
}
function setCropZoom(key, z){
  const st = CROP[key]; if(!st) return;
  const min = st.opts.fit==='contain' ? 0.5 : 1;
  st.zoom = Math.max(min, Math.min(4, z));
  const r = document.getElementById(key+'Zoom'); if(r) r.value = st.zoom;
  clampCrop(st); drawCrop(key);
}
function resetCropper(key){ const st = CROP[key]; if(!st) return; st.zoom = 1; st.x = 0; st.y = 0; const r = document.getElementById(key+'Zoom'); if(r) r.value = 1; clampCrop(st); drawCrop(key) }
function paintCrop(st, ctx, W, H, bg){
  const k = W / stageW(st);
  ctx.clearRect(0,0,W,H);
  if(bg){ ctx.fillStyle = bg; ctx.fillRect(0,0,W,H) }
  const s = baseScale(st)*st.zoom*k, w = st.img.naturalWidth*s, h = st.img.naturalHeight*s;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(st.img, (W-w)/2 + st.x*k, (H-h)/2 + st.y*k, w, h);
}
function drawCrop(key){
  const st = CROP[key], c = document.getElementById(key+'Canvas');
  if(!st || !st.ready || !c) return;
  paintCrop(st, c.getContext('2d'), c.width, c.height, st.opts.fit==='contain' ? null : '#FFFFFF');
}
function cropOutput(key){
  const st = CROP[key];
  if(!st || !st.ready) return null;
  const png = st.opts.fit==='contain';
  let W = st.opts.out, H = Math.round(st.opts.out / (st.opts.aspect||1));
  const c = document.createElement('canvas');
  const render = ()=>{ c.width = W; c.height = H; paintCrop(st, c.getContext('2d'), W, H, png ? null : '#FFFFFF') };
  render();
  let image = c.toDataURL(png ? 'image/png' : 'image/jpeg', 0.88);
  if(st.opts.maxChars && !png){
    // keep big images (covers) small enough for one shared database document
    let q = 0.82;
    while(image.length > st.opts.maxChars && q > 0.45){ image = c.toDataURL('image/jpeg', q); q -= 0.08 }
    while(image.length > st.opts.maxChars && W > 600){ W = Math.round(W*0.8); H = Math.round(H*0.8); render(); image = c.toDataURL('image/jpeg', 0.7) }
  }
  return { image, src: st.opts.keepSrc===false ? null : st.src, crop: {zoom: +st.zoom.toFixed(3), x: Math.round(st.x), y: Math.round(st.y)} };
}

/* An image field = cropper + upload/remove buttons. Value read back with imageFieldValue(key). */
const IMG_FIELD = {};
function imageFieldHTML(key, label, hint, wide){
  return `
    <div class="image-field ${wide?'wide':''}">
      <div class="crop-wrap ${wide?'wide':''}" id="${key}Crop"></div>
      <div class="image-field-side">
        <div class="form-label" style="margin:0">${label}</div>
        <div class="text-xs text-muted">${hint}</div>
        <div class="size-guide" id="${key}Size"></div>
        <div class="size-check" id="${key}Check" role="status"></div>
        <div class="flex gap-8" style="flex-wrap:wrap">
          <label class="photo-upload-btn" for="${key}File">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 16V4M7 9l5-5 5 5M5 20h14"/></svg>
            <span id="${key}UploadLabel">Upload image</span>
          </label>
          <input type="file" accept="image/*" id="${key}File" class="sr-only" onchange="onImageFieldFile('${key}', this)">
          <button type="button" class="btn btn-ghost btn-sm" id="${key}Remove" onclick="clearImageField('${key}')" style="color:var(--danger-ink)">Remove</button>
        </div>
      </div>
    </div>`;
}
function sizeGuideHTML(rec){
  if(!rec) return '';
  return `<span class="size-chip">${ICON.image}<b>${rec.w} × ${rec.h} px</b></span><span class="size-meta">Shape ${rec.ratio} · at least ${rec.minW} × ${rec.minH} px · ${rec.fmt}</span>`;
}
function ratioName(w, h){
  const g = (a,b)=> b ? g(b, a%b) : a; const d = g(w, h);
  const rw = w/d, rh = h/d;
  return rw<=20 && rh<=20 ? `${rw}:${rh}` : (w/h).toFixed(2)+':1';
}
function initImageField(key, opts, existing){
  IMG_FIELD[key] = {opts, removed:false, touched:false};
  const sg = document.getElementById(key+'Size'); if(sg) sg.innerHTML = sizeGuideHTML(opts.rec);
  const src = existing?.src || existing?.image || null;
  if(src) mountCropper(key, src, opts, existing?.src ? existing.crop : null);
  else showImagePlaceholder(key);
  updateImageFieldButtons(key);
}
function showImagePlaceholder(key){
  const f = IMG_FIELD[key];
  delete CROP[key];
  const host = document.getElementById(key+'Crop');
  if(host) host.innerHTML = `<label class="crop-empty ${f.opts.shape}" for="${key}File" style="${f.opts.aspect&&f.opts.aspect!==1?`aspect-ratio:${f.opts.aspect};height:auto;width:100%`:''}"><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="15" rx="2"/><circle cx="9" cy="11" r="2"/><path d="M21 17l-5-5-8 8"/></svg><span>Choose image</span></label>`;
}
function updateImageFieldButtons(key){
  const has = !!CROP[key];
  const lbl = document.getElementById(key+'UploadLabel'); if(lbl) lbl.textContent = has ? 'Replace image' : 'Upload image';
  const rm = document.getElementById(key+'Remove'); if(rm) rm.classList.toggle('hidden', !has);
}
async function onImageFieldFile(key, input){
  const file = input.files[0]; input.value = '';
  if(!file) return;
  const f = IMG_FIELD[key];
  try{
    const res = await readImageFile(file, f.opts.srcMax || (f.opts.fit==='contain' ? 512 : 720));
    f.touched = true; f.removed = false;
    mountCropper(key, res.src, f.opts, null);
    updateImageFieldButtons(key);
    const chk = document.getElementById(key+'Check'), rec = f.opts.rec;
    if(chk && rec){
      const small = res.w < rec.minW || res.h < rec.minH;
      const want = rec.w/rec.h, got = res.w/res.h;
      const off = Math.abs(got-want)/want > 0.12;
      chk.className = 'size-check ' + (small ? 'warn' : 'ok');
      chk.innerHTML = `Your image: <b>${res.w} × ${res.h} px</b> (${ratioName(res.w,res.h)}). ` +
        (small ? `That's smaller than ${rec.minW} × ${rec.minH} px, so it may look blurry. Use a bigger image if you can.` : 'Good size.') +
        (off ? (f.opts.fit==='contain' ? ` It isn't ${rec.ratio}, so it will sit inside the square with space around it.` : ` It isn't ${rec.ratio}, so part of it is cropped. Drag to choose what shows.`) : '');
    }
  }catch{ toast('That file could not be read. Choose a JPG, PNG or WebP image.', true) }
}
function clearImageField(key){ const chk = document.getElementById(key+'Check'); if(chk){ chk.className='size-check'; chk.innerHTML='' } const f = IMG_FIELD[key]; f.removed = true; f.touched = true; showImagePlaceholder(key); updateImageFieldButtons(key) }
/* returns undefined (unchanged), null (removed) or {image, src, crop} */
function imageFieldValue(key){
  const f = IMG_FIELD[key]; if(!f) return undefined;
  if(f.removed && !CROP[key]) return null;
  if(!CROP[key]) return undefined;
  return cropOutput(key);
}

function playerName(id){ if(!id) return 'TBD'; return STORE.players.find(p=>p.id===id)?.name || (isGuest(id) && guestName(id)) || 'Unknown player' }
const AV_PALETTE = ['#1F63FF','#1550D6','#11864D','#47536D','#5A8DFF'];   // brand blues, navy, slate and green only
function avColor(name){ let h=0; for(const c of String(name||'?')) h=(h*31+c.charCodeAt(0))%997; return AV_PALETTE[h%AV_PALETTE.length] }
function initials(name){ const s = String(name||'?').replace(/[^A-Za-z0-9]/g,''); return (s || '?').slice(0,2).toUpperCase() }
function renderAvatar(player, size=54){
  const style = `width:${size}px;height:${size}px;font-size:${Math.max(10, Math.round(size*0.36))}px;background:${avColor(player?.name)}`;
  if(player && player.photo && isImgSrc(player.photo)) return `<span class="player-avatar" style="${style}"><img src="${esc(player.photo)}"${imgAttrs(player.photo)} loading="lazy" alt=""></span>`;
  return `<span class="player-avatar" style="${style}" aria-hidden="true">${esc(initials(player?.name))}</span>`;
}
function rankClass(i){ return i===0?'rank-1':i===1?'rank-2':i===2?'rank-3':'' }
const STATUS_LABEL = {active:'Live', live:'Live', open:'Open', completed:'Completed', draft:'Draft'};
function statusBadge(s){ return `<span class="badge badge-${esc(s)}">${esc(STATUS_LABEL[s]||s)}</span>` }
const CODE_COLORS = ['#1F63FF','#1550D6','#11864D','#5A8DFF'];   // all readable on white and on navy
function tCode(t){ const words = String(t.name||'').split(/\s+/).filter(Boolean); const season = String(t.name||'').match(/season\s*(\d+)/i); if(season) return 'S'+season[1]; const c = words.filter(w=>/^[A-Za-z0-9]/.test(w)).slice(0,2).map(w=>w[0]).join('').toUpperCase(); return c || 'MT' }
function tColor(t){ return CODE_COLORS[[...String(t.id)].reduce((h,c)=>(h*31+c.charCodeAt(0))%997,0) % CODE_COLORS.length] }
const ICON_X = ic('x',18,'i-x'), ICON_LOCK = ic('lock',15,'i-inline'), ICON_WARN = ic('triangle-alert',15,'i-inline'), ICON_CUP_TH = ic('trophy',20,'i-th');
const ICON = {
  users:ic('users',22),
  trophy:ic('trophy',22),
  check:ic('circle-check',22),
  clock:ic('clock',22),
  ball:'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="m12 7.5 3.6 2.6-1.4 4.2H9.8l-1.4-4.2z"/><path d="M12 3.5v4M20.3 9.3l-4.7.8M3.7 9.3l4.7.8M7.2 19l2.6-4.7M16.8 19l-2.6-4.7"/></svg>',
  goal:'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 19.5V6.5l2.5-2h13l2.5 2v13"/><path d="M3 9h18M7.5 4.5v15M16.5 4.5v15M3 14h18"/></svg>',
  calendar:ic('calendar',20),
  alarm:ic('alarm-clock',20),
  arrow:ic('arrow-right',16),
  plus:ic('plus',16),
  phone:ic('phone',14),
  image:ic('image',16),
  hofEmblem:ic('award',48).replace('<svg ','<svg style="color:#FFF7DC" '),
  cup:ic('trophy',36,'ic-cup').replace('<svg ','<svg style="color:#E0A100" '),
};
async function copyText(text){
  try{ await navigator.clipboard.writeText(text); toast('Copied ' + text) }
  catch{ toast('Copy is blocked here. Select the number and copy it by hand.', true) }
}

const TINT_TO_SI = {'tint-blue':'blue','tint-purple':'purple','tint-green':'green','tint-gold':'gold','tint-orange':'orange'};
function statTile(icon, tint, label, value, delta){
  return `<div class="stat"><div class="stat-icon si si-${TINT_TO_SI[tint]||'blue'}">${ICON[icon]}</div><div class="stat-body"><span class="stat-label">${label}</span><span class="stat-value">${value}</span>${delta?`<span class="stat-delta">${delta}</span>`:''}</div></div>`;
}

/* =========================
   DASHBOARD
   ========================= */
function renderDashboard(){
  const tourneys = visibleTournaments();
  const stats = calculateAllStats();
  const totalMatches = matchesPlayedAll();
  const live = tourneys.filter(t=>t.status==='active');
  const completed = tourneys.filter(t=>t.status==='completed');
  const f = featuredTournament();
  const admin = isAdmin();
  const slides = heroSlides(); if(heroIdx >= slides.length) heroIdx = 0;
  setHeader(admin ? 'Welcome back, organiser' : 'Welcome to the community', 'Dashboard');

  const heroPill = f ? `<span class="live-pill"><i></i><span class="pill-text">${f.status==='active'?'Live now':'Registration open'} · ${esc(f.name)}</span></span>` : '';

  let ongoing;
  if(!f){
    ongoing = `<div class="empty" style="padding:28px 10px"><div class="empty-title">No tournament running</div><div class="text-sm">${admin?'Create the next one from Tournaments.':'The next tournament will show up here.'}</div>${admin?`<button class="btn btn-primary mt-16" onclick="openCreateTournament()">${ICON.plus} New Tournament</button>`:''}</div>`;
  } else {
    const fx = f.fixtures||[];
    const played = fx.filter(x=>hasScore(x.score1)&&hasScore(x.score2)).length;
    const stage = f.status==='open' ? (isFriendly(f) ? 'Teams announced' : 'Registration open') : isFriendly(f) ? (frMode(f)==='vs' ? 'Ties in progress' : 'Knockout in progress') : f.format==='single_elimination' ? 'Knockout in progress' : (f.knockoutDrawn ? 'Knockout stage' : (f.format==='league' ? 'League in progress' : 'Group stage in progress'));
    const facts = [`${(f.registrations||[]).length} players`];
    if(f.format==='group_knockout') f.groupsDrawn ? facts.push(`${f.groups} groups`, `Top ${f.qualifyPerGroup} qualify`) : facts.push('Group stage + Knockout');
    else facts.push(tFormat(f));
    if(fx.length) facts.push(`${played}/${fx.length} played`);
    if(f.groupDeadline && f.format!=='single_elimination') facts.push(`Ends ${fmtDate(f.groupDeadline)}`);
    else facts.push(`${tDateInfo(f).label} ${tDateInfo(f).when ? fmtDate(tDateInfo(f).when) : tDateInfo(f).text}`);
    // Live status for the banner: the stage being played now and how far through it is.
    const live = (()=>{
      if(f.status==='open') return {tag:'Registration open', label:`${(f.registrations||[]).length} registered`, pct:null};
      const kb = f.knockoutDrawn ? (f.knockoutBracket||[]) : [];
      if(kb.length){
        const r = kb.find(r=>r.some(m=>m && !m.isBye && m.team1 && m.team2 && !m.winner)) || kb.at(-1);
        const real = r.filter(m=>m && !m.isBye), done = real.filter(m=>m.winner).length;
        return {tag:r[0]?.round || 'Knockout', label:`${done}/${real.length} ${real.length===1?'match':'ties'} decided`, pct: real.length ? done/real.length : 0};
      }
      return {tag:f.format==='league' ? 'League' : 'Group stage', label:`${played}/${fx.length} matches played`, pct: fx.length ? played/fx.length : 0};
    })();
    ongoing = `
      <div class="ongoing">
        <div class="ongoing-art">
          <i class="oa-glow" aria-hidden="true"></i>${MC_OUTLINE('oa-outline')}<i class="oa-beam l" aria-hidden="true"></i><i class="oa-beam r" aria-hidden="true"></i>
          <div class="oa-top"><div class="oa-live ${f.status==='active'?'':'open'}"><i></i>${f.status==='active'?'Live':'Open'}</div><div class="oa-stage"><span class="l">${esc(live.tag)}</span><span class="s">${esc(/Round of|Final|Semi|Quarter/.test(live.tag) ? koRoundShort(live.tag) : live.tag==="Group stage" ? "Groups" : live.tag==="Registration open" ? "Sign-ups" : live.tag)}</span></div></div>
          <span class="ongoing-logo oa-flip"><span class="oa-card">
            ${(()=>{ const face = f.logo ? tournamentLogo(f, 96, 'on-color') : `<span class="ongoing-trophy">${ICON.cup.replace('width="36" height="36"','width="58" height="58"')}</span>`; return `<span class="oa-face front">${face}</span><span class="oa-face back" aria-hidden="true">${face}</span>` })()}
          </span></span>
          <b>${esc(f.name)}</b><span>${esc(tFormat(f))}</span>
          ${live.pct!==null ? `<div class="oa-prog"><div class="oa-prog-bar"><i style="width:${Math.max(3, Math.round(live.pct*100))}%"></i></div><div class="oa-prog-l">${esc(live.label)}</div></div>` : ''}
        </div>
        <div class="ongoing-body">
          <h3 class="ongoing-name">${esc(f.name)}</h3>
          <span class="badge ${f.status==='active'?'badge-open':'badge-draft'}" style="align-self:flex-start">${stage}</span>
          <div class="facts">${facts.slice(0,4).map(x=>`<span>${esc(x)}</span>`).join('')}</div>
          <button type="button" class="btn btn-primary" style="margin-top:auto" onclick="navigate('tournament-detail','${f.id}')">View tournament</button>
        </div>
      </div>`;
  }

  const recent = [...completed].sort((a,b)=>String(b.completedAt||b.createdAt||'').localeCompare(String(a.completedAt||a.createdAt||''))).slice(0,4);
  const recentHtml = recent.length===0
    ? `<div class="empty" style="padding:28px 10px"><div class="empty-title">No results yet</div><div class="text-sm">Completed tournaments and their champions appear here.</div></div>`
    : recent.map(t=>`
      <div class="recent-row" role="button" tabindex="0" onclick="navigate('tournament-detail','${t.id}')" onkeydown="if(event.key==='Enter')navigate('tournament-detail','${t.id}')">
        ${t.logo ? tournamentLogo(t, 48) : `<div class="code-tile" style="background:${tColor(t)}">${esc(tCode(t))}</div>`}
        <div class="recent-main"><b>${esc(t.name)}</b><span><span style="color:var(--success);font-weight:600">Completed</span> · ${(t.registrations||[]).length} players</span></div>
        <div class="champ-mini">${frWinner(t) ? (frWinner(t).idx>=0 ? `<span>Winner</span><b>${esc(frWinner(t).name)}</b>` : `<span>Result</span><b>Level</b>`) : t.champion?`<span>Champion</span><b>${esc(playerName(t.champion))}</b>`:''}</div>
      </div>`).join('');

  // Top 5 positions; everyone sharing the 5th place (or any place) is included.
  const ranked = rankPlayers(stats), cutRank = ranked[4]?.rank ?? Infinity;
  const topRows = ranked.filter(x=>x.rank<=cutRank).map(x=>`
      <div class="row-grid top-row" role="button" tabindex="0" onclick="openPlayer('${x.p.id}')" onkeydown="if(event.key==='Enter')openPlayer('${x.p.id}')">${rankMark(x)}${renderAvatar(x.p,30)}<span class="row-name">${esc(x.p.name)}</span><span class="row-num muted">${x.s.tourneyWins ? `<span class="lbx-title">${x.s.tourneyWins}</span>` : '–'}</span><span class="row-num"><b>${x.s.pts}</b></span></div>`).join('') || `<div class="text-sm text-muted">No players yet.</div>`;

  // Tournament cards row: live and open first, then the latest finished ones.
  const order = t => t.status==='active' ? 0 : t.status==='open' ? 1 : 2;
  const rowTs = [...tourneys].filter(t=>t.status!=='draft').sort((a,b)=>order(a)-order(b) || String(b.completedAt||b.createdAt||'').localeCompare(String(a.completedAt||a.createdAt||''))).slice(0,6);
  const tCard = t => {
    const st = t.status==='active' ? ['live','Live'] : t.status==='open' ? ['open','Registration open'] : ['done','Finished'];
    const w = frWinner(t), champ = t.status==='completed' ? (w ? (w.idx>=0 ? w.name : 'Level') : t.champion ? playerName(t.champion) : '') : '';
    return `<button type="button" class="dt-card" onclick="navigate('tournament-detail','${t.id}')">
      <span class="dt-card-top">${t.logo ? tournamentLogo(t, 44, 'on-color') : `<span class="code-tile" style="background:${tColor(t)}">${esc(tCode(t))}</span>`}<span class="dt-st ${st[0]}">${st[0]==='live'?'<i></i>':''}${st[1]}</span></span>
      <b class="dt-card-n">${esc(t.name)}</b>
      ${champ ? dtWinnerHTML(t, w, champ) : `<span class="dt-card-m">${ic('users',14)}${(t.registrations||[]).length} players · ${esc(tFormat(t))}</span>`}
    </button>`;
  };
  const tgCta = botCtaHTML();   // always shown; it can't be hidden

  document.getElementById('main').innerHTML = `
    <section class="dh ${slides.length?'has-slides':''}" aria-label="Community banner" aria-roledescription="carousel">
      ${slides.length ? `<div class="dh-slides" aria-hidden="true">${slides.map((x,i)=>`<i class="dh-slide${i===heroIdx?' on':''}" data-i="${i}"></i>`).join('')}</div>` : `<span class="dh-ghost" aria-hidden="true">${esc(commName())}</span>`}
      ${admin ? `<button type="button" class="hero-edit" onclick="openSlidesModal()">${ICON.image}<span>${slides.length?'Edit slideshow':'Add pictures'}</span></button>` : ''}
      <div class="dh-main">
        <h2 class="dh-title" aria-label="Play. Compete. Belong.">${['Play','Compete','Belong'].map((w,i)=>`<span class="dh-w" style="--i:${i}" aria-hidden="true"><span>${w}</span></span>`).join('')}</h2>
        <p class="dh-welcome">Welcome to the Milandhoo eFootball Community</p>
        <ul class="dh-feats3" aria-label="What you can do here">
          <li style="--i:0"><span class="dh-fi">${ic('trophy',18)}</span><b>Join tournaments</b><small>Leagues, cups and friendlies</small></li>
          <li style="--i:1"><span class="dh-fi">${ic('zap',18)}</span><b>Follow live results</b><small>Scores as they come in</small></li>
          <li style="--i:2"><span class="dh-fi">${ic('chart-column',18)}</span><b>Climb the rankings</b><small>Points and titles</small></li>
        </ul>
        ${slides.length>1 ? `<div class="dh-sbar"><span class="dh-cap" id="dhCap">${esc(slides[heroIdx]?.name||'')}</span><span class="dh-dots" role="group" aria-label="Pictures">${slides.map((x,i)=>`<button type="button" class="dh-dot${i===heroIdx?' on':''}" data-i="${i}" onclick="heroGo(${i})" aria-label="Picture ${i+1}${x.name?': '+esc(x.name):''}"><i></i></button>`).join('')}</span></div>` : (slides[0]?.name ? `<div class="dh-sbar"><span class="dh-cap">${esc(slides[0].name)}</span></div>` : '')}
      </div>
    </section>
    ${liveNowHTML()}
    ${tgCta}
    ${installBannerHTML()}
    <section class="ss-sec" aria-labelledby="ss-h">
      <div class="dt-sec-h"><h2 id="ss-h" class="card-title">Community in numbers</h2><span class="ss-note"><i aria-hidden="true"></i>Updates live</span></div>
      ${statStrip([['users','Players', STORE.players.length], ['trophy','Tournaments', tourneys.length], ['circle-play','Live now', live.length], ['circle-dot','Matches played', totalMatches]])}
    </section>

    <section class="dt-sec" aria-labelledby="dt-h">
      <div class="dt-sec-h"><h2 id="dt-h" class="card-title">Tournaments</h2><button type="button" class="btn-link" onclick="navigate('tournaments')">View all</button></div>
      ${rowTs.length ? `<div class="dt-row">${rowTs.map(tCard).join('')}</div>` : `<div class="card empty"><div class="empty-title">No tournaments yet</div>${admin?`<button class="btn btn-primary mt-16" onclick="openCreateTournament()">${ICON.plus} New tournament</button>`:''}</div>`}
    </section>
    <div class="grid grid-2">
      <section class="card" style="display:flex;flex-direction:column;gap:6px">
        <div class="card-head" style="margin-bottom:4px"><h2 class="card-title">Top players</h2><button type="button" class="btn-link" onclick="navigate('leaderboard')">Leaderboard</button></div>
        <div class="row-grid top-row row-head"><span>#</span><span></span><span>Player</span><span class="row-num">Trophies</span><span class="row-num">Pts</span></div>
        ${topRows}
      </section>
      <section class="card" style="display:flex;flex-direction:column;gap:6px">
        ${hofDashHTML()}
      </section>
    </div>`;
  mountHero();
  botChatStart();
}
/* Entrance for any page: list items, rows and cards in view rise in one after another,
   and plain numbers in view count up. */
const REVEAL_SEL = 'ul > li, ol > li, tbody > tr, .grid > *, .card, [class*="list"] > *, [class*="-grid"] > *, .row, .dt-card';
const REVEAL_SKIP = '[role="tablist"], .tabs, .tab-bar, .seg, .bottom-nav, .app-header, .botc-msgs, .hfd-tabs, .hcd, .pg-ghost, .modal, .lb3, .dh, .stat-strip';
let REVEAL_IO = null;
function revealOne(el, delay){
  const row = el.tagName==='TR';
  if(reduceMotion()) return el.animate([{opacity:0},{opacity:1}], {duration:380, delay, easing:'ease-out', fill:'backwards'});   // Reduce Motion: fades only
  el.animate(row ? [{opacity:0, transform:'translateY(10px)'},{opacity:1, transform:'none'}]
    : [{opacity:0, transform:'translateY(18px) scale(.97)', filter:'blur(3px)'},{opacity:1, transform:'none', filter:'blur(0)'}],
    {duration: row ? 460 : 620, delay, easing:'cubic-bezier(.22,1,.36,1)', fill:'backwards'});
}
function pageReveal(m){
  if(!m.animate) return;
  REVEAL_IO?.disconnect();
  const vh = innerHeight, seen = []; let k = 0, n = 0;
  const below = [];
  // Items are things that repeat: siblings of the same kind (cards, rows, tiles, list entries),
  // plus anything listed in REVEAL_SEL. The outermost one is animated; its insides move with it.
  const sig = el => el.tagName + '.' + [...el.classList].filter(c=>!/^(on|active|open|top|is-|st-|rank-|p\d)/.test(c)).sort().join('.');
  const pool = new Set(m.querySelectorAll(REVEAL_SEL));
  m.querySelectorAll('*').forEach(el=>{
    const par = el.parentElement; if(!par || par===m || pool.has(el)) return;
    const kids = par.children; if(kids.length<2) return;
    const me = sig(el); let same = 0;
    for(const c of kids){ if(c!==el && sig(c)===me){ same = 1; break } }
    if(same) pool.add(el);
  });
  [...pool].sort((x,y)=> x===y ? 0 : (x.compareDocumentPosition(y) & 4 ? -1 : 1)).forEach(el=>{
    if(n>=180 || el.parentElement===m || el.closest(REVEAL_SKIP) || /^(SVG|PATH|I|B|EM|SMALL|SPAN|IMG|BR|OPTION|TD|TH)$/i.test(el.tagName) && !el.matches('span.dt-card, span.lvc')) return;
    if(seen.some(p=>p.contains(el))) return;
    if(el.matches('.card') && el.querySelector('ul > li, tbody > tr, [class*="list"] > *')) return;
    const r = el.getBoundingClientRect(); if(r.height<20 || r.width<40) return;
    seen.push(el); n++;
    if(r.top < vh && r.bottom > 0){ revealOne(el, 140 + Math.min(k, 24)*45); k++ }
    else if(r.top >= vh) below.push(el);
  });
  // Further down: each one rises as it scrolls into view, once.
  if(below.length && 'IntersectionObserver' in window){
    let batch = 0, bt = 0;
    REVEAL_IO = new IntersectionObserver(es=>{
      const now = performance.now(); if(now - bt > 250) batch = 0; bt = now;
      es.forEach(e=>{ if(!e.isIntersecting) return; REVEAL_IO.unobserve(e.target); revealOne(e.target, Math.min(batch++, 8)*50) });
    }, {rootMargin:'0px 0px -8% 0px'});
    below.forEach(el=>REVEAL_IO.observe(el));
  }
  const nums = [...m.querySelectorAll('b, strong, .lbx-pts, .player-stat-val, td.pts span, .lvc-v, .hfd-tabs b, .row-num')].filter(el=>{
    if(el.children.length && !el.matches('.lvc-v')) return false;
    if(el.closest('.hcd, .bottom-nav, .app-header, input, .lb3, .ss-item, time, .botc, .stat-value, .cd-u, .dl2, .score, [class*="score"]')) return false;
    const t = (el.matches('.lvc-v') ? el.firstChild?.textContent : el.textContent || '').trim();
    if(!/^\d{2,5}$/.test(t) || +t>9999) return false;
    const r = el.getBoundingClientRect(); return r.height>0 && r.top<vh && r.bottom>0;
  }).slice(0, 40);
  nums.forEach(el=>{
    const node = el.matches('.lvc-v') ? el.firstChild : el, end = +node.textContent.trim();
    if(el.dataset.cu) return; el.dataset.cu = '1';
    const t0 = performance.now(), dur = 900;
    const step = now => { if(!el.isConnected) return; const q = Math.min(1,(now-t0)/dur), e = 1-Math.pow(1-q,3); node.textContent = Math.round(end*e); if(q<1) requestAnimationFrame(step); else { node.textContent = end; delete el.dataset.cu } };
    node.textContent = '0'; requestAnimationFrame(step);
  });
}

/* ---- Dashboard: tournaments being played now, each with progress and its deadline ---- */
function liveNowHTML(){
  const list = visibleTournaments().filter(t=>t.status==='active' || t.status==='open')
    .sort((a,b)=>(a.status==='active'?0:1)-(b.status==='active'?0:1));
  if(!list.length) return '';
  const nLive = list.filter(t=>t.status==='active').length;
  const card = t => {
    const open = t.status==='open', lp = open ? null : liveProgress(t), n = (t.registrations||[]).length;
    const dl = open ? t.regDeadline : lp.dl, ms = dl ? deadlineMsOf(dl) : NaN;
    const left = ms - Date.now(), urgent = Number.isFinite(ms) && left > 0 && left < 864e5;
    const stage = open ? 'Registration open' : lp.stage;
    const prog = open ? `<span class="lvc-box"><span class="lvc-k">${ic('users',14)}Registered</span><span class="lvc-v">${n}<small>players</small></span></span>`
      : lp.total ? `<span class="lvc-box"><span class="lvc-k">${ic('circle-check',14)}${lp.inKo ? 'Ties decided' : 'Matches played'}<em>${lp.pct}%</em></span><span class="lvc-v">${lp.done}<small>/ ${lp.total}</small></span><span class="lvc-bar"><i style="--w:${Math.max(2, lp.pct)}%"></i></span></span>` : '';
    const when = Number.isFinite(ms) ? `<span class="lvc-box lvc-dl${urgent?' urgent':''}">
        <span class="lvc-k">${ic('alarm-clock',14)}${open ? 'Registration closes' : `${esc(stage)} deadline`}<em>${esc(fmtShort(dl))}</em></span>
        ${cdBig(dl, open ? 'Registration closed' : 'Deadline passed')}</span>` : '';
    return `<button type="button" class="lvc ${open?'open':''}" onclick="navigate('tournament-detail','${t.id}')">
      <span class="lvc-head">
        ${t.logo ? tournamentLogo(t, 52, 'on-color') : `<span class="code-tile" style="background:${tColor(t)}">${esc(tCode(t))}</span>`}
        <span class="lvc-t"><b>${esc(t.name)}</b><small><span class="lvc-pill"><i></i>${open ? 'Open' : 'Live'}</span>${esc(stage)} · ${n} players</small></span>
        <span class="lvc-go" aria-hidden="true">${ic('chevron-right',20)}</span>
      </span>
      ${prog || when ? `<span class="lvc-grid${prog && when ? '' : ' one'}">${prog}${when}</span>` : ''}
    </button>`;
  };
  return `<section class="lvs" aria-labelledby="lvs-h">
    <h2 class="lvs-h" id="lvs-h"><i class="lvs-dot" aria-hidden="true"></i>${nLive ? 'Live now' : 'Open for registration'}<span>${list.length}</span></h2>
    <div class="lvs-list ${list.length>1?'multi':''}">${list.map(card).join('')}</div>
  </section>`;
}

/* ---- Dashboard: the MG bot, with a little chat that plays what it sends ---- */
const BOT_SVG = `<svg class="bot-svg" viewBox="0 0 96 96" aria-hidden="true">
  <line x1="48" y1="10" x2="48" y2="22" stroke="#BFE6FF" stroke-width="3" stroke-linecap="round"/>
  <circle class="bot-ant" cx="48" cy="9" r="5" fill="#7CF0B2"/>
  <rect x="14" y="22" width="68" height="54" rx="20" fill="#fff"/>
  <rect x="22" y="31" width="52" height="34" rx="13" fill="#0B1B3F"/>
  <g class="bot-eyes"><rect x="33" y="40" width="9" height="13" rx="4.5" fill="#5EC8FF"/><rect x="54" y="40" width="9" height="13" rx="4.5" fill="#5EC8FF"/></g>
  <rect x="6" y="42" width="8" height="16" rx="4" fill="#BFE6FF"/><rect x="82" y="42" width="8" height="16" rx="4" fill="#BFE6FF"/>
  <rect x="34" y="78" width="28" height="8" rx="4" fill="#BFE6FF" opacity=".7"/>
</svg>`;
function botCtaHTML(){
  const bub = [['alarm-clock','Group stage ends in 2 hours. Finish your matches.'], ['circle-check','Result: MG Ace 3–1 MG Abo · Group B'], ['calendar','Your next match: vs MG L30'], ['megaphone','Announcement: Season 14 registration opens Friday.']];
  return `<section class="botc" aria-labelledby="botc-h">
    <div class="botc-top">
      <span class="botc-bot">${BOT_SVG}<span class="botc-tg">${TG_SVG}</span></span>
      <div class="botc-head"><span class="botc-tag"><i></i>MG Bot · online</span><h2 id="botc-h">Your matches, straight to Telegram</h2></div>
    </div>
    <p>Link your profile to <b>@MGefootballbot</b> for fixtures, results, standings, deadline reminders and community announcements.</p>
    <div class="botc-chat" aria-hidden="true">
      <span class="botc-av">${BOT_SVG}</span>
      <div class="botc-msgs">
        ${bub.map(([i,t],k)=>`<span class="botc-msg${k===0?' on':''}">${ic(i,15)}<span>${t}</span></span>`).join('')}
        <span class="botc-typing"><i></i><i></i><i></i></span>
      </div>
    </div>
    <div class="botc-foot">
      <a class="botc-btn" href="${TG_BOT_LINK}" target="_blank" rel="noopener noreferrer"><span class="botc-btn-ic">${TG_SVG}</span><span class="botc-btn-t"><b>Open MG Bot</b><small>Then tap Start and share your number</small></span><span class="botc-btn-go">${ic('arrow-right',18)}</span></a>
    </div>
  </section>`;
}

/* The bot card's chat: one message at a time. "typing…", the message, a pause, the next. */
let BOT_CHAT = 0;
function botChatStart(){
  const box = document.querySelector('.botc-msgs'); if(!box) return;
  const id = ++BOT_CHAT, msgs = [...box.querySelectorAll('.botc-msg')], typing = box.querySelector('.botc-typing');
  if(reduceMotion()) return;
  const alive = () => id===BOT_CHAT && box.isConnected, later = (f, ms) => setTimeout(()=>{ if(alive()) f() }, ms);
  let k = msgs.findIndex(m=>m.classList.contains('on')); if(k<0) k = 0;
  const next = () => {
    msgs[k].classList.remove('on'); msgs[k].classList.add('out');
    const was = msgs[k]; later(()=>was.classList.remove('out'), 400);
    k = (k+1) % msgs.length;
    typing.classList.add('on');
    later(()=>{ typing.classList.remove('on'); msgs[k].classList.add('on'); later(next, 3200) }, 900);
  };
  later(next, 3000);
}

/* ---- Dashboard: Hall of Fame, MG and national achievements together, champions stand out ---- */
let HFD_TAB = 'all';
function hofDashList(){
  const all = hofAll(), side = h => hofSideOf(h)==='other' ? 'nat' : 'mg';
  const list = HFD_TAB==='all' ? [...all.filter(h=>side(h)==='mg').slice(0,3), ...all.filter(h=>side(h)==='nat').slice(0,2)].sort(hofSort)
    : all.filter(h=>side(h)===HFD_TAB).slice(0,5);
  const place = {champion:['gold','Champion', ic('trophy',12)], runner_up:['silver','Runner-up','2'], third:['bronze','3rd place','3']};
  const row = (h, k) => {
    const p = hofPlayer(h), [cls, lab, mark] = place[h.type] || ['award', hofTitle(h), ic('star',12)], nat = side(h)==='nat';
    const id = h.playerId ? `onclick="openPlayer('${h.playerId}')" role="button" tabindex="0" onkeydown="if(event.key==='Enter')openPlayer('${h.playerId}')"` : '';
    return `<li class="hfd ${cls}" style="--k:${k}" ${id}>
      <span class="hfd-av">${hofAvatar(h, 40)}<i>${mark}</i></span>
      <span class="hfd-m"><span class="hfd-top"><b>${esc(p.name)}</b><em class="hfd-place ${cls}">${esc(lab)}</em></span><span class="hfd-tn">${esc(h.tournament || hofTitle(h))}</span><small class="hfd-org ${nat?'nat':''}"><i>${esc(nat ? niceName(h.organizerName || 'Other organiser') : 'MG')}</i>${esc(hofDate(h) || '')}${hofIsTeam(h) ? hofMembersHTML(h, 16) : ''}</small></span>
    </li>`;
  };
  return list.length ? `<ul class="hfd-list">${list.map(row).join('')}</ul>`
    : `<div class="empty" style="padding:24px 10px"><div class="empty-title" style="font-size:20px">No achievements yet</div><div class="text-sm">${isAdmin()?'Add titles and awards from the Hall of Fame page.':'Titles and awards will be listed here.'}</div></div>`;
}
function hofDashTab(k){
  HFD_TAB = k;
  document.querySelectorAll('.hfd-tabs button').forEach(b=>{ const on = b.dataset.k===k; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on) });
  const box = document.getElementById('hfdList'); if(!box) return;
  box.innerHTML = hofDashList(); softIn(box);
}
function hofDashHTML(){
  const all = hofAll(), titles = l => l.filter(h=>h.type==='champion').length;
  const mg = all.filter(h=>hofSideOf(h)==='ours'), nat = all.filter(h=>hofSideOf(h)==='other');
  const tab = (k, icon, label, n) => `<button type="button" data-k="${k}" class="${HFD_TAB===k?'on':''}" aria-pressed="${HFD_TAB===k}" onclick="hofDashTab('${k}')" title="${n!==null ? n+' '+(k==='mg'?'MG':'national')+' titles' : 'MG and national'}">${icon ? ic(icon,15) : ''}${n!==null ? `<b>${n}</b>` : ''}<span>${label}</span></button>`;
  return `<div class="card-head hfd-head"><h2 class="card-title">Hall of Fame</h2><button type="button" class="btn-link" onclick="navigate('halloffame')">View all</button></div>
    <div class="hfd-tabs" role="group" aria-label="Show achievements">${tab('all', 'layers', 'All', null)}${tab('mg', 'trophy', 'MG', titles(mg))}${tab('nat', 'award', 'National', titles(nat))}</div>
    <div id="hfdList">${hofDashList()}</div>`;
}

/* Winner block on a finished tournament card. */
function dtWinnerHTML(t, w, name){
  const pic = w ? (w.idx>=0 ? frCrest(t, w.idx, '34px') : `<span class="dtw-cup">${ic('trophy',18)}</span>`)
    : renderAvatar(STORE.players.find(p=>p.id===t.champion) || {name}, 34);
  return `<span class="dtw"><span class="dtw-pic">${pic}<i>${ic('trophy',10)}</i></span><span class="dtw-m"><small>${w ? (w.idx>=0 ? 'Winner' : 'Result') : 'Champion'}</small><b>${esc(name)}</b></span></span>`;
}

/* ---- Dashboard slideshow ---- */
let heroIdx = 0, heroTimer = null;
const HERO_MS = 6500, SLIDE_MAX = 12;
function heroPaint(){
  const box = document.querySelector('.dh-slides'); if(!box) return;
  const slides = heroSlides(), n = slides.length; if(!n) return;
  [heroIdx, (heroIdx+1)%n].forEach(i=>{
    const el = box.querySelector(`.dh-slide[data-i="${i}"]`), u = cssUrl(slides[i]?.image);
    if(el && u && !el.dataset.set){ el.style.backgroundImage = u; el.dataset.set = '1' }
  });
}
function heroShow(i){
  const slides = heroSlides(), n = slides.length; if(!n) return;
  heroIdx = ((i % n) + n) % n;
  heroPaint();
  document.querySelectorAll('.dh-slide').forEach(el=>el.classList.toggle('on', +el.dataset.i===heroIdx));
  document.querySelectorAll('.dh-dot').forEach(el=>{ const on = +el.dataset.i===heroIdx; el.classList.toggle('on', on); if(on) el.setAttribute('aria-current','true'); else el.removeAttribute('aria-current') });
  const cap = document.getElementById('dhCap'); if(cap) cap.textContent = slides[heroIdx]?.name || '';
}
function heroGo(i){ heroShow(i); heroStart() }
function heroStart(){
  clearInterval(heroTimer); heroTimer = null;
  if(heroSlides().length < 2 || !document.querySelector('.dh-slides')) return;
  heroTimer = setInterval(()=>{
    if(!document.querySelector('.dh-slides')){ clearInterval(heroTimer); heroTimer = null; return }
    if(document.hidden) return;
    heroShow(heroIdx + 1);
  }, HERO_MS);
}
function mountHero(){
  heroPaint(); heroStart();
  const dh = document.querySelector('.dh.has-slides');
  if(!dh || dh.dataset.swipe) return;
  dh.dataset.swipe = '1';
  let x0 = null, y0 = 0;
  dh.addEventListener('touchstart', e=>{ const t = e.touches[0]; x0 = t.clientX; y0 = t.clientY }, {passive:true});
  dh.addEventListener('touchend', e=>{
    if(x0===null) return; const t = e.changedTouches[0], dx = t.clientX - x0, dy = t.clientY - y0; x0 = null;
    if(Math.abs(dx) > 50 && Math.abs(dy) < 40 && heroSlides().length > 1) heroGo(heroIdx + (dx < 0 ? 1 : -1));
  }, {passive:true});
}
const SLIDE_OPTS = {shape:'wide', fit:'cover', aspect:16/9, out:1600, maxChars:320000, srcMax:2400, keepSrc:false, rec:{w:1600, h:900, minW:1200, minH:675, ratio:'16:9 (wide)', fmt:'JPG'}};
function slideItems(){ return Array.isArray(STORE.slides?.items) ? STORE.slides.items : [] }
function openSlidesModal(){
  if(!isAdmin()){ toast('Admin access required', true); return }
  const items = slideItems();
  const row = (x, i) => `<li class="sl-row">
      <span class="sl-thumb" style="background-image:${cssUrl(x.image)||'none'}"></span>
      <input class="form-input" value="${esc(x.name||'')}" maxlength="40" placeholder="Name (optional)" aria-label="Name for picture ${i+1}" onchange="renameSlide('${x.id}', this.value)">
      <span class="sl-acts">
        <button type="button" class="btn btn-ghost btn-icon" onclick="moveSlide('${x.id}',-1)" ${i===0?'disabled':''} aria-label="Move up">${ic('arrow-up',16)}</button>
        <button type="button" class="btn btn-ghost btn-icon" onclick="moveSlide('${x.id}',1)" ${i===items.length-1?'disabled':''} aria-label="Move down">${ic('arrow-down',16)}</button>
        <button type="button" class="btn btn-ghost btn-icon danger" onclick="deleteSlide('${x.id}')" aria-label="Remove picture">${ic('trash-2',16)}</button>
      </span>
    </li>`;
  openModal(`
    <div class="modal-head"><div class="modal-title">Dashboard slideshow</div><button type="button" class="btn btn-ghost btn-icon" onclick="closeModal()" aria-label="Close">${ICON_X}</button></div>
    <div class="modal-body sl-body">
      <p class="text-sm text-muted" style="margin:0">The pictures change every few seconds behind the dashboard title, in this order. A dark shade is added so the text stays readable. Up to ${SLIDE_MAX} pictures.</p>
      ${items.length ? `<ol class="sl-list">${items.map(row).join('')}</ol>` : `<div class="sl-empty">${ic('images',22)}<span>No pictures yet. Add your first one below.</span></div>`}
      ${!items.length && STORE.cover?.image ? `<div class="sl-old"><span class="sl-thumb" style="background-image:${cssUrl(STORE.cover.image)}"></span><span class="text-sm">Your old cover picture shows until you add pictures here.</span><button type="button" class="btn btn-secondary btn-sm" onclick="saveCover(null);rerender();openSlidesModal()">Remove it</button></div>` : ''}
      ${items.length < SLIDE_MAX ? `<section class="sl-add">
        <h3 class="sl-h">Add a picture</h3>
        ${imageFieldHTML('slide', 'Picture', 'Wide pictures work best (16:9). On computers the title sits on the left, so a player on the right side of the picture looks best. Phones show the middle.', true)}
        <div class="form-group" style="margin:0"><label class="form-label" for="slName">Name on the picture (optional)</label><input class="form-input" id="slName" maxlength="40" placeholder="e.g. Ruud Gullit"></div>
        <button type="button" class="btn btn-primary" id="slAddBtn" onclick="addSlideFromModal()">${ic('plus',16)}<span>Add to slideshow</span></button>
      </section>` : `<p class="text-sm text-muted" style="margin:0">The slideshow is full. Remove a picture to add another.</p>`}
    </div>
    <div class="modal-foot"><button type="button" class="btn btn-primary" onclick="closeModal()">Done</button></div>`, 'lg');
  if(items.length < SLIDE_MAX) initImageField('slide', SLIDE_OPTS, null);
}
async function addSlideFromModal(){
  const v = imageFieldValue('slide');
  if(!v){ toast('Choose a picture first', true); return }
  const btn = document.getElementById('slAddBtn'); if(btn){ btn.disabled = true; btn.querySelector('span').textContent = 'Uploading…' }
  let image = v.image;
  if(STORE.mode==='shared' && typeof uploadDataUrl==='function' && AUTH?.sb && isDataImg(image)){
    try{ image = await uploadDataUrl(image, 'brand') }catch(e){ console.warn('Slide upload later', e); if(typeof scheduleOffload==='function') scheduleOffload(8000) }
  }
  const name = (document.getElementById('slName')?.value || '').trim().slice(0,40);
  const items = [...slideItems(), {id:uid(), image, name}].slice(0, SLIDE_MAX);
  saveSlides(items);
  heroIdx = items.length - 1;
  rerender(); openSlidesModal();
  toast('Picture added to the slideshow');
}
function renameSlide(id, name){ saveSlides(slideItems().map(x=> x.id===id ? {...x, name:String(name||'').trim().slice(0,40)} : x)); rerender(); toast('Name saved') }
function moveSlide(id, d){
  const items = [...slideItems()], i = items.findIndex(x=>x.id===id), j = i + d;
  if(i<0 || j<0 || j>=items.length) return;
  [items[i], items[j]] = [items[j], items[i]];
  saveSlides(items); rerender(); openSlidesModal();
}
function deleteSlide(id){ saveSlides(slideItems().filter(x=>x.id!==id)); heroIdx = 0; rerender(); openSlidesModal(); toast('Picture removed') }
const TG_DISMISSED = () => { try{ return localStorage.getItem('mg-tg-cta')==='1' }catch{ return false } };
function TG_DISMISS(){ try{ localStorage.setItem('mg-tg-cta','1') }catch{} document.querySelector('.tg-cta')?.remove() }

/* Times shown to viewers. */
function lastResultOf(t){
  let best = null;
  (t.fixtures||[]).forEach(f=>{ if(f.scoredAt && realResult(f) && (!best || f.scoredAt > best.at)) best = {at:f.scoredAt, a:f.team1, b:f.team2, s:`${f.score1}–${f.score2}`} });
  (t.knockoutBracket||[]).flat().forEach(m=>{ if(m && m.scoredAt && m.winner && (!best || m.scoredAt > best.at)){ const r = koResult(t, m); best = {at:m.scoredAt, a:m.team1, b:m.team2, s: r.total ? `${r.total[0]}–${r.total[1]}` : ''} } });
  return best;
}
function updatedAtOf(t){ const lr = lastResultOf(t); return [t.resultsAt, lr?.at].filter(Boolean).sort().pop() || '' }
function whenText(iso){
  if(!iso) return '';
  const d = new Date(iso), now = new Date(), mins = Math.round((now-d)/60000);
  if(mins < 1) return 'just now';
  if(mins < 60) return `${mins} min ago`;
  const sameDay = d.toDateString()===now.toDateString();
  const y = new Date(now); y.setDate(now.getDate()-1);
  const hm = d.toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit'});
  if(sameDay) return `today at ${hm}`;
  if(d.toDateString()===y.toDateString()) return `yesterday at ${hm}`;
  return fmtDateTime(iso);
}
const ICON_CLOCK_SM = ic('clock',14);
function updatedLine(parts){ const p = parts.filter(Boolean); return p.length ? `<div class="upd-line"><span class="upd-a">${ICON_CLOCK_SM}${p[0]}</span>${p.slice(1).map(x=>`<span class="upd-b">${x}</span>`).join('')}</div>` : '' }
/* Leaderboard movement: compares with the table before the latest batch of results
   (everything entered within 3 hours of the newest result counts as one batch). */
function latestBatchCutoff(){
  let newest = '';
  STORE.tournaments.forEach(t=>{ const u = updatedAtOf(t); if(u > newest) newest = u; if(t.status==='completed' && t.completedAt > newest) newest = t.completedAt });
  if(!newest) return null;
  const all = [];
  STORE.tournaments.forEach(t=>{
    (t.fixtures||[]).forEach(f=>{ if(f.scoredAt) all.push(f.scoredAt) });
    (t.knockoutBracket||[]).flat().forEach(m=>{ if(m && m.scoredAt) all.push(m.scoredAt) });
    if(t.status==='completed' && t.completedAt) all.push(t.completedAt);
  });
  all.sort();
  // walk back from the newest result while gaps stay under 3 hours
  let start = all.at(-1);
  for(let i=all.length-2;i>=0;i--){ if(new Date(start) - new Date(all[i]) <= 3*3600e3) start = all[i]; else break }
  return {cutoff:start, newest};
}
function rankMoves(ranked){
  const b = latestBatchCutoff(); if(!b) return {};
  const before = rankPlayers(calculateAllStats(b.cutoff));
  const prev = {}; before.forEach(x=>{ prev[x.p.id] = x.rank });
  const out = {}; ranked.forEach(x=>{ const p = prev[x.p.id]; if(p && p!==x.rank) out[x.p.id] = p - x.rank });
  out.__since = b.cutoff; out.__newest = b.newest;
  return out;
}
function moveBadge(d){
  if(!d) return '';
  return d>0 ? `<span class="mv up" title="Up ${d} place${d>1?'s':''}"><i class="tri" aria-hidden="true"></i>${d}</span>`
             : `<span class="mv down" title="Down ${-d} place${d<-1?'s':''}"><i class="tri" aria-hidden="true"></i>${-d}</span>`;
}
function rankPlayers(stats){
  // Order: total points. Players level on points share the position (1, 2, 2, 4 …);
  // within a shared position they are listed by goal difference, goals scored, then win percentage.
  const gd = s => s.gf - s.ga;
  const list = STORE.players.map(p=>({p, s:stats[p.id]})).sort((a,b)=> (b.s.pts-a.s.pts) || (gd(b.s)-gd(a.s)) || (b.s.gf-a.s.gf) || (parseFloat(b.s.winPct)-parseFloat(a.s.winPct)) || (b.s.wins-a.s.wins) || (b.s.matches-a.s.matches) || b.s.lastAt.localeCompare(a.s.lastAt) || b.s.addedAt.localeCompare(a.s.addedAt) || String(a.p.name).localeCompare(String(b.p.name)));
  list.forEach((x,i)=>{ x.rank = i && x.s.pts===list[i-1].s.pts ? list[i-1].rank : i+1; x.tied = false });
  list.forEach((x,i)=>{ if((list[i-1] && list[i-1].rank===x.rank) || (list[i+1] && list[i+1].rank===x.rank)) x.tied = true });
  return list;
}
const MEDAL_BY_RANK = {1:'gold', 2:'silver', 3:'bronze'};
/* Position badge: metallic disc for 1st–3rd, a plain tile otherwise. "=" marks a shared position. */
function rankBadge(rank, metal, tied){
  return `<span class="rk ${metal ? 'rk-'+metal : ''}" aria-label="Position ${rank}${tied?', shared':''}">${digitSVG(rank)}${tied?'<small>=</small>':''}</span>`;
}
function rankMark(x){ return rankBadge(x.rank, x.s.pts>0 && MEDAL_BY_RANK[x.rank], x.tied) }

/* =========================
   PLAYERS
   ========================= */
function renderPlayers(){
  setHeader('Community', 'Players');
  const gs = document.getElementById('globalSearch');
  if(gs && gs.value!==playerQuery) gs.value = playerQuery;
  document.getElementById('main').innerHTML = `
    <div class="pl-bar">
      <label class="pl-search">${ic('search',18)}<input type="search" id="plSearch" placeholder="Search players" aria-label="Search players" autocomplete="off" value="${esc(playerQuery)}" oninput="playerQuery=this.value; filterPlayers()"></label>
      ${isAdmin() ? `<button type="button" class="btn btn-primary" onclick="openPlayerModal()">${ic('user-plus',18)}<span>Add player</span></button>` : ''}
    </div>
    <div class="pl-roles" id="plRoles"></div>
    <div id="playersGrid"></div>`;
  filterPlayers();
}
/* Community roles: admins run the community; everyone else is a member. */
const isRoleAdmin = p => p?.role==='admin';
const roleTag = p => isRoleAdmin(p) ? `<span class="pp-tag role-admin">${ic('shield-check',14)}Admin</span>` : `<span class="pp-tag">${ic('user',14)}Member</span>`;
let playerRole = 'all';

/* A phone number that opens a Telegram chat with that number (7-digit numbers are Maldives, +960). */
function telegramNumber(phone){
  let d = String(phone||'').replace(/[^\d+]/g, '');
  if(d.startsWith('+')) d = d.slice(1); else if(d.startsWith('00')) d = d.slice(2);
  d = d.replace(/\D/g, '');
  if(d.length===7) d = '960' + d;
  return d.length>=8 && d.length<=15 ? d : '';
}
function telegramLink(phone){
  const n = telegramNumber(phone);
  if(!n) return `<span>${esc(phone)}</span>`;
  return `<a class="tg-link" href="https://t.me/+${n}" target="_blank" rel="noopener noreferrer" title="Open Telegram chat" aria-label="Open Telegram chat with ${esc(phone)}">${esc(phone)}<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M21.5 4.1 2.9 11.3c-1.3.5-1.2 2.3.1 2.6l4.6 1.4 1.8 5.6c.3 1 1.6 1.3 2.3.5l2.6-2.6 4.6 3.4c.9.6 2.1.1 2.3-.9l3.1-15.1c.3-1.4-1.1-2.6-2.8-2.1zM17 8.3l-7.6 6.9-.3 3.2-1.4-4.4L17 8.3z"/></svg></a>`;
}

/* Every title a player has won: MG tournaments (from results and the Hall of Fame) and, from the
   Hall of Fame, other organisers' tournaments, shown with the organiser's name. */
function playerAllTitles(pid, s){
  const list = s.titles.map(tn=>({name: tn, org: ''}));
  const seen = new Set(list.map(x=>x.name.trim().toLowerCase()));
  (STORE.hof||[]).forEach(h=>{
    if(h.playerId!==pid || h.type!=='champion' || h.organizer!=='other') return;
    const nm = String(h.tournament||'').trim(); if(!nm || seen.has(nm.toLowerCase())) return;
    seen.add(nm.toLowerCase()); list.push({name: nm, org: hofOrg(h)});
  });
  return list;
}
/* Titles section of a player card: every title won (other organisers named), or "No titles yet". */
function playerTitlesBox(s, pid){
  const titles = playerAllTitles(pid, s);
  const ru = s.tourneyRunnerUp ? `<span class="pc-ru">${s.tourneyRunnerUp}× Runner-up</span>` : '';
  return `<section class="pc-sec pc-titles${titles.length ? '' : ' none'}">
      <div class="pc-sec-head"><span class="pc-sec-label">${ICON.cup.replace('width="36" height="36"','width="16" height="16"')}Titles${titles.length ? `<i class="pc-count">${titles.length}</i>` : ''}</span>${ru}</div>
      ${titles.length ? `<ul>${titles.map(x=>`<li>${esc(x.name)}</li>`).join('')}</ul>` : `<p class="pc-none">No titles yet</p>`}
    </section>`;
}
const PC_EDIT = ic('square-pen',17);
const PC_DEL = ic('trash-2',17);
/* Player list: one compact row per player; tapping it opens the profile. */
function renderPlayerCards(players, stats, rankOf){
  if(players.length===0) return `<div class="empty" style="grid-column:1/-1"><div class="empty-title">${playerQuery?'No matching players':'No players yet'}</div><div class="text-sm">${playerQuery?'Try a different name.':isAdmin()?'Add your first player to get started.':'Players will appear here once registered.'}</div></div>`;
  return players.map(p=>{
    const s = stats[p.id], r = rankOf[p.id];
    const titles = playerAllTitles(p.id, s).length;
    return `<button type="button" class="pl-row" onclick="openPlayer('${p.id}')">
      ${renderAvatar(p, 48)}
      <span class="pl-main"><span class="pl-nm"><b>${esc(p.name)}</b>${titles ? `<i class="pl-titles" title="${titles} title${titles>1?'s':''} won">${ic('trophy',13)}${titles} title${titles>1?'s':''}</i>` : ''}</span><span>${s.matches} played · ${s.wins} wins</span></span>
      <span class="pl-side">${r && s.pts>0 ? `<b>#${r}</b><span>${s.pts} pts</span>` : `<span>Unranked</span>`}</span>
      ${ic('chevron-right',18,'pl-chev')}
    </button>`}).join('');
}

function filterPlayers(){
  const q = playerQuery.trim().toLowerCase();
  const stats = calculateAllStats(), ranked = rankPlayers(stats), rankOf = {};
  ranked.forEach(x=>{ rankOf[x.p.id] = x.rank });
  // Most titles first; equal titles by ranking.
  const players = STORE.players.filter(p=>p.name.toLowerCase().includes(q))
    .sort((a,b)=>playerAllTitles(b.id, stats[b.id]).length-playerAllTitles(a.id, stats[a.id]).length || (rankOf[a.id]??1e9)-(rankOf[b.id]??1e9));
  const grid = document.getElementById('playersGrid');
  if(!grid) return;
  const admins = players.filter(isRoleAdmin), members = players.filter(p=>!isRoleAdmin(p));
  const nA = STORE.players.filter(isRoleAdmin).length, nAll = STORE.players.length;
  const roles = document.getElementById('plRoles');
  if(roles) roles.innerHTML = `<div class="seg-group" role="group" aria-label="Role">${[['all','All',nAll],['admin','Admins',nA],['member','Members',nAll-nA]].map(([k,l,n])=>`<button type="button" class="seg ${playerRole===k?'active':''}" aria-pressed="${playerRole===k}" onclick="playerRole='${k}'; filterPlayers(); softIn(document.getElementById('playersGrid'))">${l} <span class="seg-n">${n}</span></button>`).join('')}</div>
    <span class="page-sub">${q ? `${players.length ? players.length+(players.length===1?' player matches':' players match') : 'No players match'} “${esc(playerQuery.trim())}”` : 'Tap a player to see their profile'}</span>`;
  const sec = (title, icon, list, cls) => list.length ? `<section class="pl-sec ${cls}"><h2 class="pl-sec-h">${ic(icon,16)}${title}<span>${list.length}</span></h2><div class="pl-grid">${renderPlayerCards(list, stats, rankOf)}</div></section>` : '';
  if(!players.length){ grid.innerHTML = `<div class="pl-grid">${renderPlayerCards([], stats, rankOf)}</div>`; return }
  grid.innerHTML = playerRole==='admin' ? (admins.length ? sec('Admins','shield-check',admins,'admins') : `<div class="pl-grid">${renderPlayerCards([], stats, rankOf)}</div>`)
    : playerRole==='member' ? (members.length ? sec('Members','users',members,'members') : `<div class="pl-grid">${renderPlayerCards([], stats, rankOf)}</div>`)
    : sec('Admins','shield-check',admins,'admins') + sec('Members','users',members,'members');
}

/* =========================
   PLAYER PROFILE: details, stats, form, recent finishes, titles.
   ========================= */
/* How a player finished in one tournament: {label, tone} where tone is gold/silver/bronze/live/plain. */
function playerFinish(t, pid){
  if(t.status==='open') return {label:'Registered', tone:'plain'};
  if(t.status==='draft') return null;
  if(isFriendly(t) && frMode(t)==='vs'){
    const mine = frTeamOf(t, pid), w = t.status==='completed' ? frWinner(t) : null, team = mine>=0 ? frTeamName(t, mine) : 'Friendly';
    if(!w) return {label: t.status==='active' ? `${team} · playing` : team, tone: t.status==='active' ? 'live' : 'plain'};
    return w.idx===mine ? {label:`Won with ${team}`, tone:'gold'} : {label: w.idx<0 ? `${team} · drawn` : `${team} · lost`, tone:'plain'};
  }
  const pl = isFriendly(t) ? friendlyPlacings(t) : decidedPlacings(t);
  if(pl){
    if(pl.champion===pid) return {label:'Champion', tone:'gold'};
    if(pl.runner_up===pid) return {label:'Runner-up', tone:'silver'};
    if(pl.third===pid) return {label:'3rd place', tone:'bronze'};
    if(pl.fourth===pid) return {label:'4th place', tone:'plain'};
  }
  const live = t.status==='active';
  let lastRound = '', out = false, alive = false;
  (t.knockoutBracket||[]).forEach(round=>round.forEach(m=>{
    if(!m || m.isBye || (m.team1!==pid && m.team2!==pid)) return;
    lastRound = m.round || lastRound;
    if(m.winner && m.winner!==pid && m.team1 && m.team2) out = true;
    alive = !m.winner;
  }));
  if(lastRound) return out ? {label:`Out in the ${lastRound}`, tone:'plain'} : {label: live ? `Playing the ${lastRound}` : lastRound, tone: live ? 'live' : 'plain'};
  const g = (t.groupData||[]).find(g=>g.players.some(x=>x.playerId===pid));
  if(g){
    const pos = computeStandings(t, g).findIndex(r=>r.playerId===pid) + 1;
    const where = t.format==='league' ? 'League' : `Group ${g.name}`;
    return {label: pos ? `${where} · ${ordinalN(pos)}` : where, tone: live && !t.knockoutDrawn ? 'live' : 'plain'};
  }
  return live ? {label:'In progress', tone:'live'} : {label:'Took part', tone:'plain'};
}
/* A tournament the player is in right now: live pill, where they stand, their record and what's left. */
function liveFinishHTML(t, pid, f){
  const logo = t.logo ? tournamentLogo(t, 44) : `<span class="code-tile sm" style="background:${tColor(t)}">${esc(tCode(t))}</span>`;
  let stand = esc(f.label), stats = '', prog = '', next = '';
  const mine = (t.fixtures||[]).filter(x=>x.team1===pid || x.team2===pid);
  const tie = (t.knockoutBracket||[]).flat().find(m=>m && !m.isBye && m.team1 && m.team2 && !m.winner && (m.team1===pid || m.team2===pid));
  const g = (t.groupData||[]).find(g=>g.players.some(x=>x.playerId===pid));
  if(tie){
    const opp = tie.team1===pid ? tie.team2 : tie.team1;
    stand = `${esc(tie.round || 'Knockout')}`;
    next = `<span class="lf-next">${ic('swords',14)}vs <b>${esc(playerName(opp))}</b></span>`;
  } else if(g && !t.knockoutDrawn){
    const rows = computeStandings(t, g), i = rows.findIndex(r=>r.playerId===pid), r = rows[i];
    const q = t.format==='league' ? 0 : (+t.qualifyPerGroup || 0);
    stand = `${t.format==='league' ? 'League' : 'Group '+esc(g.name)} · <b>${ordinalN(i+1)}</b> of ${rows.length}`;
    if(r) stats = `<span class="lf-stats"><i><b>${r.points}</b>pts</i><i><b>${r.wins}</b>W</i><i><b>${r.draws}</b>D</i><i><b>${r.losses}</b>L</i>${q ? `<i class="${i < q ? 'in' : 'out'}">${i < q ? 'In a qualifying place' : `Top ${q} go through`}</i>` : ''}</span>`;
    const done = mine.filter(x=>hasScore(x.score1) && hasScore(x.score2)).length;
    if(mine.length) prog = `<span class="lf-prog"><span class="lf-bar"><i style="width:${Math.round(done/mine.length*100)}%"></i></span><small>${done} of ${mine.length} played${mine.length-done ? ` · <b>${mine.length-done} left</b>` : ''}</small></span>`;
  }
  return `<li class="lf-li"><button type="button" class="lf" onclick="navigate('tournament-detail','${t.id}')">
    <span class="lf-top">${logo}<span class="lf-name"><b>${esc(t.name)}</b><span class="lf-stand">${stand}</span></span>${/^Out /.test(f.label) ? '<span class="lf-live off">Out</span>' : '<span class="lf-live"><i></i>Live</span>'}</span>
    ${stats}${prog}${next}
  </button></li>`;
}
const ordinalN = n => n + (n%100>=11 && n%100<=13 ? 'th' : ({1:'st',2:'nd',3:'rd'}[n%10] || 'th'));
/* Last results, newest first: W / D / L with score and opponent. Knockout ties count once. */
function playerForm(pid, n=5){
  const out = [];
  STORE.tournaments.forEach(t=>{
    (t.fixtures||[]).forEach(f=>{
      if(!realResult(f) || (f.team1!==pid && f.team2!==pid)) return;
      const me1 = f.team1===pid, a = me1 ? f.score1 : f.score2, b = me1 ? f.score2 : f.score1;
      out.push({at:String(f.scoredAt||t.completedAt||t.createdAt||''), ord:+f.matchday||0, grp:f.group||'', r: a>b?'W':a<b?'L':'D', s:`${a}–${b}`, opp: me1 ? f.team2 : f.team1, t});
    });
    (t.knockoutBracket||[]).forEach((round, ri)=>round.forEach(m=>{
      if(!m || m.isBye || !m.team1 || !m.team2 || (m.team1!==pid && m.team2!==pid)) return;
      const r = koResult(t, m), me1 = m.team1===pid, fmt = koFmt(t, m), opp = me1 ? m.team2 : m.team1, at = String(m.scoredAt||t.completedAt||'');
      if(fmt==='2leg' || fmt==='bo3'){
        // Each leg (or game) is its own match in the list.
        const legs = koLegs(t, m), word = fmt==='bo3' ? 'Game' : 'Leg';
        legs.forEach((l, li)=>{ if(!hasScore(l[0]) || !hasScore(l[1])) return;
          const a = me1 ? l[0] : l[1], b = me1 ? l[1] : l[0];
          out.push({at: at ? at + '#' + li : '', ord:1000+ri+li/10, r: a>b?'W':a<b?'L':'D', s:`${a}–${b}`, opp, t, ko:`${m.round} · ${word} ${li+1}`});
        });
        if(m.tb && hasScore(m.tb.a) && hasScore(m.tb.b)){ const a = me1 ? m.tb.a : m.tb.b, b = me1 ? m.tb.b : m.tb.a;
          out.push({at: at ? at + '#9' : '', ord:1000+ri+.9, r: a>b?'W':a<b?'L':'D', s:`${a}–${b}`, opp, t, ko:`${m.round} · Tie-breaker`}) }
        return;
      }
      if(!m.winner) return;
      out.push({at, ord:1000+ri, r: m.winner===pid ? 'W' : 'L', s: r.total ? `${me1?r.total[0]:r.total[1]}–${me1?r.total[1]:r.total[0]}` : '', opp, t, ko:m.round});
    }));
  });
  // Newest first. Results saved without a time keep the schedule order (later matchday or round = newer).
  return out.sort((x,y)=>y.at.localeCompare(x.at) || y.ord-x.ord).slice(0, n);
}
/* One achievement: medal tile in the placing's colour, the tournament, the organiser and the date. */
const ACH_IC = {champion:['trophy','gold'], runner_up:['medal','silver'], third:['medal','bronze'], award:['star','award']};
function achDate(h){
  const w = String(h.when||'');
  if(/^\d{4}-\d{2}-\d{2}/.test(w)){ try{ return new Date(w).toLocaleDateString('en-GB',{day:'numeric', month:'short', year:'numeric', timeZone:'Indian/Maldives'}) }catch{} }
  return hofDate(h);
}
function achRowHTML(h){
  const [icn, cls] = ACH_IC[h.type] || ACH_IC.award;
  const org = h.organizer==='other' ? String(h.organizerName || 'Other organiser').trim().toUpperCase() : hofIsFriendly(h) ? 'Friendly' : niceName(commName());
  const what = hofTitle(h), d = achDate(h);
  return `<li class="ach-row">
    <span class="ach-ic ${cls}">${ic(icn,20)}</span>
    <span class="ach-main"><b>${esc(h.tournament || what)}</b><span class="ach-org">${ic('users',13)}<span>${esc(org)}</span>${hofIsTeam(h) ? `<span class="ach-team">${isImgSrc(h.teamLogo) ? hofTeamCrest(h, 16) : ''}<span>with ${esc(h.team || h.playerName)}</span></span>` : ''}</span>
      <span class="ach-foot"><em class="${cls}">${esc(what)}</em>${d ? `<time>${ic('calendar',13)}${esc(d)}</time>` : ''}</span></span>
  </li>`;
}
/* Last matches, oldest on the left and the latest on the right (marked), each with score and opponent. */
/* Stage and leg as small separate tags ("Semi Finals", "Leg 1"), so they never break mid-phrase. */
const pf4Tags = stage => stage ? `<span class="pf4-tags">${String(stage).split(' · ').filter(Boolean).map(x=>`<i>${esc(x)}</i>`).join('')}</span>` : '';
function formStripHTML(form, all){
  const word = {W:'Won', D:'Draw', L:'Lost'};
  const tally = ['W','D','L'].map(k=>[k, form.filter(x=>x.r===k).length]).filter(x=>x[1]);
  const row = (x, i) => {
    const stage = x.ko ? x.ko : x.t.format==='league' ? 'League' : x.grp ? 'Group '+x.grp : '';
    return `<li class="pf3-row ${x.r}">
      <span class="frm ${x.r}" title="${word[x.r]}">${x.r}</span>
      <span class="pf3-main"><b>vs ${esc(playerName(x.opp))}</b>${pf4Tags(stage)}</span>
      <span class="pf3-side"><b>${esc(x.s)}</b>${i===0 ? '<em>Latest</em>' : ''}</span>
    </li>`;
  };
  // Matches in a row from the same tournament sit under one tournament heading.
  const groups = (list, start=0) => { const out = []; list.forEach((x, k)=>{ const g = out[out.length-1];
      if(g && g.t===x.t) g.items.push([x, start+k]); else out.push({t:x.t, items:[[x, start+k]]}) });
    return out.map(g=>`<div class="pf4-grp"><div class="pf4-t">${ic('trophy',14)}<span>${esc(g.t.name)}</span></div><ol class="pf3-list">${g.items.map(([x,k])=>row(x,k)).join('')}</ol></div>`).join('') };
  const older = (all||[]).slice(form.length);
  return `<div class="pp-form3">
    <div class="pf3-head">
      <span class="pf3-ht"><span class="pf3-title">Previous matches</span><span class="pf3-sub">Last ${form.length}<span class="pf3-tally">${tally.map(([k,n])=>`<i class="${k}">${n}${k}</i>`).join('')}</span></span></span>
      ${older.length ? `<button type="button" class="pf3-toggle" aria-expanded="false" aria-controls="pf3Older" onclick="pf3Toggle(this)"><span>Show all</span><i class="pf3-tg-ic">${ic('chevron-down',16)}</i></button>` : ''}
    </div>
    ${groups(form)}
    ${older.length ? `<div class="pf3-more" id="pf3Older" hidden><div class="pf3-more-in"><div class="pf3-div"><span>Earlier matches</span><span class="pf3-tally">${['W','D','L'].map(k=>[k, older.filter(x=>x.r===k).length]).filter(x=>x[1]).map(([k,n])=>`<i class="${k}">${n}${k}</i>`).join('')}</span></div>${groups(older, 1)}</div></div>` : ''}
  </div>`;
}
function pf3Toggle(btn){
  const box = document.getElementById('pf3Older'); if(!box) return;
  const open = box.hidden || box.classList.contains('closing');
  btn.setAttribute('aria-expanded', open);
  btn.classList.toggle('open', open);
  btn.querySelector('span').textContent = open ? 'Show less' : 'Show all';
  clearTimeout(box._t);
  if(open){ box.classList.remove('closing'); box.hidden = false; void box.offsetHeight; box.classList.add('shown') }
  else { box.classList.remove('shown'); box.classList.add('closing'); box._t = setTimeout(()=>{ box.hidden = true; box.classList.remove('closing') }, 380) }
}
const TG_LINKED = {ids:null, at:0};
async function loadTgLinked(force){
  if(!AUTH.sb || (!force && Date.now()-TG_LINKED.at < 60000)) return TG_LINKED.ids;
  try{ const {data, error} = await AUTH.sb.rpc('tg_linked_ids'); if(!error){ TG_LINKED.ids = new Set((data||[]).map(x=>typeof x==='string' ? x : x.tg_linked_ids || x.player_id)); TG_LINKED.at = Date.now() } }catch{}
  return TG_LINKED.ids;
}
function tgStatusHTML(pid){
  const linked = TG_LINKED.ids ? TG_LINKED.ids.has(pid) : null;
  if(linked) return `<div class="tg-state on">${TG_SVG}<span><b>Telegram linked</b><small>Fixtures, results and reminders arrive on Telegram</small></span></div>`;
  return `<div class="tg-state">${TG_SVG}<span><b>${linked===false ? 'Telegram not linked' : 'Telegram'}</b><small>Link once to get fixtures, results, standings and deadlines from the bot</small></span><a class="btn btn-tg" href="${TG_BOT_LINK}" target="_blank" rel="noopener noreferrer">Link Telegram</a></div>`;
}
function renderPlayerProfile(pid){
  const p = STORE.players.find(x=>x.id===pid);
  if(!p){ setHeader('Players', 'Player'); document.getElementById('main').innerHTML = `<div class="card empty"><div class="empty-title">Player not found</div><button class="btn btn-primary mt-16" onclick="navigate('players')">All players</button></div>`; return }
  setHeader('Players', 'Player profile', "navigate('players')");
  if(!TG_LINKED.ids || Date.now()-TG_LINKED.at > 60000) loadTgLinked().then(()=>{ if(currentView==='player' && currentPlayerId===pid){ const el = document.getElementById('ppTg'); if(el) el.innerHTML = tgStatusHTML(pid) } });
  const stats = calculateAllStats(), s = stats[pid], ranked = rankPlayers(stats), me = ranked.find(x=>x.p.id===pid);
  const admin = isAdmin(), ph = STORE.phones[pid];
  const titles = playerAllTitles(pid, s);
  const form = playerForm(pid, 5);
  const achList = hofAll().filter(h=>hofHasPlayer(h, pid));
  const gd = s.gf - s.ga;
  const ts = STORE.tournaments.filter(t=>t.status!=='draft' && (t.registrations||[]).some(r=>r.playerId===pid))
    .sort((a,b)=>String(b.completedAt||b.startDateTime||b.createdAt||'').localeCompare(String(a.completedAt||a.startDateTime||a.createdAt||'')));
  const finishes = ts.map(t=>({t, f:playerFinish(t, pid)})).filter(x=>x.f);
  const best = finishes.filter(x=>x.f.label==='Champion').length;
  const stat = (v,l,cls='') => `<div class="pp-stat ${cls}"><b>${v}</b><span>${l}</span></div>`;
  document.getElementById('main').innerHTML = `
    <section class="pp-hero">
      <span class="pp-avring">${renderAvatar(p, 96)}</span>
      <div class="pp-id">
        <h2 class="pp-name">${esc(p.name)}</h2>
        <div class="pp-tags">
          ${roleTag(p)}
          ${me && s.pts>0 ? `<span class="pp-tag rank">${ic('chart-column',14)}#${me.rank} in the standings</span>` : `<span class="pp-tag">Unranked</span>`}
          <span class="pp-tag">${ic('trophy',14)}${titles.length} title${titles.length===1?'':'s'}</span>
          <span class="pp-tag">${ic('calendar',14)}${ts.length} tournament${ts.length===1?'':'s'}</span>
        </div>
      </div>
      <div class="pp-actions">
        <button type="button" class="btn btn-secondary" onclick="H2H.a='${pid}'; H2H.b=null; navigate('h2h', null, {keep:true})">${ic('swords',18)}<span>Compare</span></button>
        ${admin ? `<button type="button" class="btn btn-secondary btn-icon" onclick="openPlayerModal('${pid}')" aria-label="Edit ${esc(p.name)}" title="Edit">${PC_EDIT}</button><button type="button" class="btn btn-secondary btn-icon danger" onclick="deletePlayer('${pid}')" aria-label="Delete ${esc(p.name)}" title="Delete">${PC_DEL}</button>` : ''}
      </div>
    </section>

    <section class="card pp-card">
      <h3 class="pp-h">Stats</h3>
      <div class="pp-stats">
        ${stat(s.pts,'Points','hl')}${stat(s.matches,'Played')}${stat(s.wins,'Won')}${stat(s.draws,'Drawn')}${stat(s.losses,'Lost')}
        ${stat(Math.round(parseFloat(s.winPct))+'%','Win rate')}${stat(s.gf,'Scored')}${stat(s.ga,'Conceded')}${stat((gd>0?'+':'')+gd,'Goal diff')}${stat(titles.length,'Titles')}
      </div>
      ${form.length ? formStripHTML(form, playerForm(pid, Infinity)) : ''}
    </section>

    <div class="pp-cols">
      <section class="card pp-card">
        <h3 class="pp-h">Recent tournaments</h3>
        ${finishes.length ? `<ol class="pp-fin">${finishes.slice(0,8).map(({t,f})=> t.status==='active' ? liveFinishHTML(t, pid, f) : `<li><button type="button" onclick="navigate('tournament-detail','${t.id}')">
            ${t.logo ? tournamentLogo(t, 40) : `<span class="code-tile sm" style="background:${tColor(t)}">${esc(tCode(t))}</span>`}
            <span class="pp-fin-t"><b>${esc(t.name)}</b><small>${esc(fmtDate(t.completedAt||t.startDateTime||t.date||t.createdAt))}</small></span>
            <span class="fin-badge ${f.tone}">${f.tone==='gold'||f.tone==='silver'||f.tone==='bronze' ? ic(f.tone==='gold'?'trophy':'medal',14) : ''}${esc(f.label)}</span>
          </button></li>`).join('')}</ol>${finishes.length>8 ? `<div class="text-xs text-muted" style="margin-top:8px">Showing the latest 8 of ${finishes.length}.</div>` : ''}`
          : `<div class="st-empty">${esc(p.name)} hasn't played in a tournament yet.</div>`}
      </section>
      <div class="pp-side">
        <section class="card pp-card">
          <h3 class="pp-h">Achievements${achList.length ? `<span class="pp-h-n">${achList.length}</span>` : ''}</h3>
          ${achList.length ? `<ul class="ach-list">${achList.map(achRowHTML).join('')}</ul>` : `<div class="st-empty">No achievements yet</div>`}
          ${admin && achList.some(h=>!h.live) ? `<button type="button" class="btn btn-secondary btn-sm ach-add" onclick="exportAchievements('${pid}')">${ICON_DL} Export achievements</button>` : ''}
          ${admin ? `<button type="button" class="btn btn-secondary btn-sm ach-add" onclick="openHofModal(); setTimeout(()=>{ const s=document.getElementById('h_player'); if(s){ s.value='${pid}'; s.dispatchEvent(new Event('change',{bubbles:true})) } }, 60)">${ic('plus',16)} Add achievement</button>` : ''}
        </section>
        <section class="card pp-card">
          <h3 class="pp-h">Details</h3>
          <dl class="pp-dl">
            ${admin ? `<div><dt>Phone</dt><dd>${ph ? `${telegramLink(ph)} <button type="button" class="btn-link" onclick="copyText('${esc(ph)}')">Copy</button>` : '<span class="text-muted">Not added</span>'}</dd></div>` : ''}
          </dl>
          ${squadChipHTML(p)}
          <div id="ppTg">${tgStatusHTML(pid)}</div>
        </section>
      </div>
    </div>`;
}

const IMG_SIZES = {
  photo: {w:512, h:512, minW:256, minH:256, ratio:'1:1 (square)', fmt:'JPG or PNG', label:'Player photo'},
  logo: {w:512, h:512, minW:256, minH:256, ratio:'1:1 (square)', fmt:'PNG with a transparent background is best', label:'Community & tournament logo'},
  cover: {w:1500, h:500, minW:1200, minH:400, ratio:'3:1 (wide)', fmt:'JPG', label:'Dashboard cover'},
  side: {w:720, h:600, minW:480, minH:400, ratio:'6:5', fmt:'JPG', label:'Sidebar picture'},
  hofcover: {w:1400, h:400, minW:1050, minH:300, ratio:'7:2 (wide)', fmt:'JPG', label:'Hall of Fame picture'}
};
const PHOTO_OPTS = {shape:'circle', fit:'cover', out:256, rec:IMG_SIZES.photo};
const LOGO_OPTS = {shape:'square', fit:'contain', out:512, rec:IMG_SIZES.logo};

function openPlayerModal(id){
  if(!isAdmin()){ toast('Admin access required', true); return }
  const p = id ? STORE.players.find(x=>x.id===id) : {name:'', photo:null, achievements:''};
  if(!p) return;
  openModal(`
    <div class="modal-head">
      <div class="modal-title">${id?'Edit':'Add'} Player</div>
      <button type="button" class="btn btn-ghost btn-icon" onclick="closeModal()" aria-label="Close">${ICON_X}</button>
    </div>
    <div class="modal-body">
      ${imageFieldHTML('photo', 'Profile picture', 'Upload a photo, then drag and zoom until the face sits nicely in the circle.')}
      <div class="form-group">
        <label class="form-label" for="p_name">Player Name</label>
        <input class="form-input" id="p_name" value="${esc(p.name)}" placeholder="e.g. MG L30" maxlength="40">
      </div>
      <div class="form-group">
        <label class="form-label" for="p_phone">Phone number</label>
        <input class="form-input" id="p_phone" type="tel" inputmode="tel" autocomplete="off" value="${esc(id ? (STORE.phones[id]||'') : '')}" placeholder="e.g. +960 777 1234" maxlength="24">
        <div class="text-xs text-muted" style="margin-top:6px">Only organisers can see phone numbers. Leave empty if you don't have one.</div>
      </div>
      <div class="form-group"><span class="form-label">Role</span>
        ${choiceHTML('p_role', [['member','Member','Plays in the community','user'],['admin','Admin','Helps run the community','shield-check']], p.role==='admin' ? 'admin' : 'member', 'tiles two')}
      </div>
      <div class="form-group">
        <span class="form-label" id="psqLabel">Squad screenshot <span class="text-muted" style="font-weight:500">(optional)</span></span>
        <div id="psq" aria-labelledby="psqLabel"></div>
        <input type="file" id="p_sq" accept="image/png,image/jpeg,image/webp" hidden onchange="psqPick(this.files[0]); this.value=''">
        <div class="text-xs text-muted" style="margin-top:6px">Their eFootball squad screen. It shows on their public profile.</div>
      </div>
      <div class="text-sm text-muted">Matches, wins, win% and titles are calculated from tournament results.</div>
    </div>
    <div class="modal-foot">
      <button type="button" class="btn btn-secondary" onclick="closeModal()">Cancel</button>
      <button type="button" class="btn btn-primary" id="pSaveBtn" onclick="savePlayer('${id||''}')">${id?'Save Changes':'Add Player'}</button>
    </div>`);
  initImageField('photo', PHOTO_OPTS, p.photo ? {image:p.photo, src:p.photoSrc, crop:p.photoCrop} : null);
  if(PSQ.preview) URL.revokeObjectURL(PSQ.preview);
  PSQ = {file:null, preview:'', remove:false, existing: p.squad?.url ? p.squad : null, err:''};
  psqRender();
  setTimeout(()=>document.getElementById('p_name')?.focus(), 50);
}
/* Squad screenshot in the player form: picked here, uploaded when the player is saved. */
let PSQ = {file:null, preview:'', remove:false, existing:null, err:''};
function psqRender(){
  const el = document.getElementById('psq'); if(!el) return;
  const src = PSQ.preview || (!PSQ.remove && PSQ.existing?.url) || '';
  el.innerHTML = src ? `<div class="psq-card">
      <img src="${esc(src)}" alt="Squad screenshot">
      <div class="psq-info"><b>${PSQ.preview ? 'New screenshot' : 'Saved screenshot'}</b><span>${PSQ.preview ? esc(PSQ.file?.name||'') : 'Added '+esc(fmtDate(PSQ.existing?.at))}</span>
        <div class="psq-acts"><button type="button" class="btn btn-secondary btn-sm" onclick="document.getElementById('p_sq').click()">Change</button><button type="button" class="btn btn-ghost btn-sm" style="color:var(--danger-ink)" onclick="psqRemove()">Remove</button></div></div>
    </div>${PSQ.err ? `<div class="psq-err" role="alert">${esc(PSQ.err)}</div>` : ''}`
    : `<button type="button" class="psq-drop" onclick="document.getElementById('p_sq').click()">${ic('image',22)}<b>Add squad screenshot</b><small>PNG, JPG or WEBP, up to 10 MB</small></button>${PSQ.err ? `<div class="psq-err" role="alert">${esc(PSQ.err)}</div>` : ''}`;
}
function psqRemove(){ if(PSQ.preview) URL.revokeObjectURL(PSQ.preview); PSQ.file = null; PSQ.preview = ''; PSQ.remove = !!PSQ.existing; PSQ.err = ''; psqRender() }
function psqPick(file){
  if(!file) return;
  PSQ.err = '';
  if(!/^image\/(png|jpeg|webp)$/.test(file.type) && !/\.(png|jpe?g|webp)$/i.test(file.name)) PSQ.err = 'Only PNG, JPG or WEBP images can be added.';
  else if(file.size > 10*1048576) PSQ.err = `That image is ${(file.size/1048576).toFixed(1)} MB. The limit is 10 MB.`;
  else if(file.size < 2048) PSQ.err = 'That file is too small to be a screenshot.';
  if(PSQ.err){ psqRender(); return }
  const url = URL.createObjectURL(file), img = new Image();
  img.onload = ()=>{
    if(img.naturalWidth < 300 || img.naturalHeight < 200){ URL.revokeObjectURL(url); PSQ.err = 'That image is very small. Add a full screenshot of the squad.'; psqRender(); return }
    if(PSQ.preview) URL.revokeObjectURL(PSQ.preview);
    PSQ.file = file; PSQ.preview = url; PSQ.remove = false; psqRender();
  };
  img.onerror = ()=>{ URL.revokeObjectURL(url); PSQ.err = "That file couldn't be opened as an image."; psqRender() };
  img.src = url;
}
async function psqUpload(pid){
  const f = PSQ.file, ext = /png/.test(f.type) ? 'png' : /webp/.test(f.type) ? 'webp' : 'jpg';
  const type = ext==='png' ? 'image/png' : ext==='webp' ? 'image/webp' : 'image/jpeg';
  if(STORE.mode!=='shared' || !AUTH?.sb){
    const data = await new Promise((res, rej)=>{ const r = new FileReader(); r.onload = ()=>res(r.result); r.onerror = rej; r.readAsDataURL(f) });
    return {url:data, at:new Date().toISOString()};
  }
  const path = `squads/${pid}/${uid().slice(0,16)}.${ext}`;
  const {error} = await AUTH.sb.storage.from('media').upload(path, f, {contentType:type, cacheControl:'31536000', upsert:false});
  if(error) throw error;
  return {url: MEDIA_PREFIX + path, path, at: new Date().toISOString()};
}

function applyImage(obj, field, val){
  if(val===undefined) return;
  if(val===null){ obj[field] = null; obj[field+'Src'] = null; obj[field+'Crop'] = null; return }
  obj[field] = val.image; obj[field+'Src'] = val.src; obj[field+'Crop'] = val.crop;
}

async function savePlayer(id){
  const name = cleanText(document.getElementById('p_name').value);
  if(!name){ toast('Enter a player name', true); return }
  const players = DB.get('players');
  if(players.some(p=>p.id!==id && p.name.toLowerCase()===name.toLowerCase())){ toast('A player with that name already exists', true); return }
  const phone = document.getElementById('p_phone').value.trim().replace(/\s+/g,' ');
  if(phone && !/^\+?[0-9][0-9 ()\-]{4,22}$/.test(phone)){ toast('Enter the phone number with digits only (spaces, +, - and brackets are fine)', true); return }
  const img = imageFieldValue('photo');
  const role = document.getElementById('p_role')?.value || 'member';
  let pid = id || uid();
  // Squad screenshot: upload first, so the player is only saved once the picture is safely stored.
  let squad;   // undefined = unchanged
  const oldSquad = id ? STORE.players.find(p=>p.id===id)?.squad : null;
  if(PSQ.file){
    const btn = document.getElementById('pSaveBtn'); if(btn){ btn.disabled = true; btn.textContent = 'Uploading screenshot…' }
    try{ squad = await psqUpload(pid) }
    catch(e){ console.warn('squad upload', e); if(btn){ btn.disabled = false; btn.textContent = id ? 'Save Changes' : 'Add Player' } toast("The squad screenshot couldn't be uploaded. Check your connection and try again.", true); return }
  } else if(PSQ.remove) squad = null;
  if(id){
    const idx = players.findIndex(p=>p.id===id);
    if(idx>=0){ players[idx] = {...players[idx], name}; if(role==='admin') players[idx].role = 'admin'; else delete players[idx].role; applyImage(players[idx], 'photo', img); if(squad!==undefined){ if(squad) players[idx].squad = squad; else delete players[idx].squad } }
  } else {
    const p = {id:pid, name, photo:null, createdAt:new Date().toISOString()};
    if(role==='admin') p.role = 'admin';
    applyImage(p, 'photo', img);
    if(squad) p.squad = squad;
    players.push(p);
  }
  // The replaced screenshot is no longer used anywhere.
  if(squad!==undefined && oldSquad?.path && oldSquad.path.startsWith('squads/') && oldSquad.path!==squad?.path && AUTH?.sb) AUTH.sb.storage.from('media').remove([oldSquad.path]).catch(()=>{});
  if(PSQ.preview){ URL.revokeObjectURL(PSQ.preview); PSQ.preview = '' } PSQ.file = null;
  DB.set('players', players);
  if((STORE.phones[pid]||'') !== phone) setPhone(pid, phone);
  closeModal();
  rerender();
  toast(id ? 'Player updated' : 'Player added');
}

async function deletePlayer(id){
  const p = STORE.players.find(x=>x.id===id);
  if(!p) return;
  const inUse = STORE.tournaments.filter(t=>(t.registrations||[]).some(r=>r.playerId===id)).length;
  const ok = await confirmDialog('Delete player', `Delete ${p.name}?${inUse?` They appear in ${inUse} tournament${inUse>1?'s':''}; those results will show "Unknown player".`:''} This cannot be undone.`, 'Delete');
  if(!ok) return;
  DB.set('players', DB.get('players').filter(x=>x.id!==id));
  if(STORE.phones[id]) setPhone(id, '');
  if(currentView==='player') navigate('players', null, {replace:true}); else rerender();
  toast('Player deleted');
}

/* =========================
   TOURNAMENTS LIST
   ========================= */
function renderTournaments(){
  setHeader('Compete', 'Tournaments');
  const opts = [['all','All'],['active','Live'],['open','Open'],['completed','Completed']].concat(isAdmin()?[['draft','Drafts']]:[]);
  document.getElementById('main').innerHTML = `
    <div class="tabs-wrap">
      <div class="segmented" role="group" aria-label="Filter tournaments">
        ${opts.map(([v,l])=>`<button type="button" class="seg ${tourneyFilter===v?'active':''}" aria-pressed="${tourneyFilter===v}" data-filter="${v}" onclick="filterTournaments('${v}')">${l}</button>`).join('')}
      </div>
      ${isAdmin() ? `<div class="t-new"><button type="button" class="btn btn-secondary" onclick="openFriendlyModal()">${ICON.plus} New friendly</button><button type="button" class="btn btn-primary" onclick="openCreateTournament()">${ICON.plus} New Tournament</button></div>` : ''}
    </div>
    ${draftsStripHTML()}
    <div class="grid grid-3" id="tourneyGrid"></div>`;
  filterTournaments(tourneyFilter);
}

/* Date label by status: "Starting on" before it starts, "Started on" while live, "Ended on" once completed. */
function tDateInfo(t){
  if(t.status==='completed') return {label:'Ended on', when: t.completedAt || t.startDateTime || t.date};
  if(t.status==='active') return {label:'Started on', when: t.startDateTime || t.startedAt || t.date};
  if(t.startDateTime || t.date) return {label:'Starting on', when: t.startDateTime || t.date};
  // Not scheduled yet: the start date is set when the organiser starts it (after registration).
  return t.regDeadline && regEnabled(t) ? {label:'Registration closes', when: t.regDeadline} : {label:'Starts', when:'', text:'after registration closes'};
}
const tDateText = t => { const d = tDateInfo(t); return d.text || fmtDateTime(d.when) };
function renderTournamentCards(list){
  if(list.length===0) return `<div class="card empty" style="grid-column:1/-1"><div class="empty-title">No tournaments here yet</div><div class="text-sm">${isAdmin()?'Create one with New Tournament.':'New tournaments will appear here.'}</div></div>`;
  return list.map(t=>{
    const n = (t.registrations||[]).length;
    const fw = frWinner(t);
    const champ = t.status==='active' ? liveBoxHTML(t)
      : fw ? `<div class="champ-box">${fw.idx>=0 ? frCrest(t, fw.idx, '36px') : ICON.cup.replace('width="36" height="36"','width="26" height="26"')}<div style="min-width:0"><small>${fw.idx>=0 ? 'Winner' : 'Result'}</small><b>${fw.idx>=0 ? esc(fw.name) : 'Level'} <span class="champ-score">${fw.score}</span></b>${t.completedAt?`<span class="champ-ended">Ended on ${fmtDate(t.completedAt)}</span>`:''}</div></div>`
      : t.champion ? `<div class="champ-box has-pic"><span class="champ-pic">${renderAvatar(STORE.players.find(p=>p.id===t.champion) || {name:playerName(t.champion)}, 44)}<i class="champ-pic-cup">${ic('trophy',12)}</i></span><div style="min-width:0"><small>Champion</small><b>${esc(playerName(t.champion))}</b>${t.completedAt?`<span class="champ-ended">Ended on ${fmtDate(t.completedAt)}</span>`:''}</div></div>`
      : `<div class="champ-box" style="background:var(--surface-2)"><span class="stat-icon tint-blue" style="width:36px;height:36px;border-radius:10px">${ICON.calendar}</span><div style="min-width:0"><small style="color:var(--muted)">${tDateInfo(t).label}</small><b style="font-size:18px">${tDateText(t)}</b></div></div>`;
    return `
    <button type="button" class="t-card st-${esc(t.status)}" onclick="navigate('tournament-detail','${t.id}')">
      ${tCardHead(t)}
      <div class="t-card-body">
        <div><div class="t-card-name">${esc(t.name)}</div><div class="t-card-meta">${tFormat(t)}${t.prize?.champion?` · Prize ${esc(t.prize.champion)}`:''}</div></div>
        ${champ}
        <div class="t-card-foot"><span>${n} player${n===1?'':'s'}</span><b>${t.status==='completed'?'View results':t.status==='active'?'Open tournament':'View tournament'}</b></div>
      </div>
    </button>`}).join('');
}

/* Card header: navy with a soft glow in the status colour and faint pitch lines; live tournaments show progress. */
function tCardHead(t){
  const stage = t.status==='active' ? liveProgress(t).stage : '';
  return `<div class="t-card-head st-${esc(t.status)}">
    ${MC_OUTLINE('t-card-pitch tc-mc')}
    ${t.status==='active' ? '<i class="tc-beam l" aria-hidden="true"></i><i class="tc-beam r" aria-hidden="true"></i>' : ''}
    ${t.logo ? `<span class="tc-logo">${tournamentLogo(t, 76, 'on-color')}</span>` : `<span class="t-card-code">${esc(tCode(t))}</span>`}
    <div class="t-card-side">
      ${t.status==='active' ? `<span class="t-live"><i></i>Live</span>` : t.status==='completed' ? `<span class="badge badge-completed tc-done">${ic('circle-check',13)}Completed</span>` : statusBadge(t.status)}
      ${t.status==='active' ? `<span class="t-card-stage">${esc(stage)}</span>` : ''}
    </div>
  </div>`;
}

function filterTournaments(status){
  tourneyFilter = status;
  document.querySelectorAll('[data-filter]').forEach(b=>{ const on = b.dataset.filter===status; b.classList.toggle('active', on); b.setAttribute('aria-pressed', on) });
  const all = visibleTournaments();
  const grid = document.getElementById('tourneyGrid');
  const live = all.filter(t=>t.status==='active');
  const sec = (title, icon, list, cls='') => list.length ? `<h2 class="t-sec ${cls}">${ic(icon,16)}${title}<span>${list.length}</span></h2>${renderTournamentCards(list)}` : '';
  // All: what is being played now comes first, as wide cards; then open, then finished.
  if(status==='all') grid.innerHTML = all.length ? (live.length ? `<h2 class="t-sec live"><i class="t-sec-dot"></i>Live now<span>${live.length}</span></h2>${renderTournamentCards(live)}` : '')
      + sec('Open for registration', 'user-plus', all.filter(t=>t.status==='open'))
      + sec('Finished', 'circle-check', all.filter(t=>t.status==='completed'))
      + (isAdmin() ? sec('Drafts', 'lock', all.filter(t=>t.status==='draft')) : '')
    : renderTournamentCards([]);
  else if(status==='active') grid.innerHTML = renderTournamentCards(live);
  else grid.innerHTML = renderTournamentCards(all.filter(t=>t.status===status));
}
/* Progress of a live tournament: the stage being played, matches (or ties) done and the next deadline. */
function liveProgress(t){
  const fx = t.fixtures||[], ko = (t.knockoutBracket||[]).flat().filter(m=>m && !m.isBye && m.team1 && m.team2);
  const inKo = t.format==='single_elimination' || (t.knockoutDrawn && (!fx.length || fx.every(fxDone) || groupLocked(t)));
  const [done, total] = inKo ? [ko.filter(m=>m.winner).length, ko.length] : [fx.filter(fxDone).length, fx.length];
  const stage = inKo ? (currentKoRoundName(t) || 'Knockout stage') : t.format==='league' ? 'League' : 'Group stage';
  const dl = inKo ? t.rules?.roundDeadlines?.[currentKoRoundName(t)] : t.groupDeadline;
  return {inKo, done, total, pct: total ? Math.round(done/total*100) : 0, stage, dl};
}
/* The body box of a live card: same place and shape as the champion box on finished cards. */
function liveBoxHTML(t){
  const lp = liveProgress(t);
  if(!lp.total) return `<div class="champ-box live-box"><div class="lb-row"><b>${esc(lp.stage)}</b></div></div>`;
  return `<div class="champ-box live-box">
    <div class="lb-row"><span><b>${lp.done}</b> of ${lp.total} ${lp.inKo ? 'ties decided' : 'matches played'}</span><em>${lp.pct}%</em></div>
    <span class="lb-bar"><i style="width:${Math.max(2, lp.pct)}%"></i></span>
    ${lp.dl ? (()=>{ const ms = deadlineMsOf(lp.dl), left = ms - Date.now(), urgent = left > 0 && left < 864e5;
      return `<span class="lb-dlx${urgent?' urgent':''}"><span class="lb-dlx-h">${ic('alarm-clock',15)}<b>${urgent ? 'Ends soon' : 'Deadline'}</b><em>${esc(fmtShort(lp.dl))}</em></span>${cdBig(lp.dl, 'Deadline passed')}</span>` })() : ''}
  </div>`;
}
function currentKoRoundName(t){ const r = (t.knockoutBracket||[]).find(r=>r.some(m=>m && !m.isBye && m.team1 && m.team2 && !m.winner)); return r?.[0]?.round || '' }

/* =========================
   UNFINISHED FORMS
   The New Tournament and New Friendly forms save themselves on this device as you type, so closing the window,
   pressing back or leaving the app loses nothing. Reopening the form carries on from the draft; the Tournaments
   page lists unfinished drafts with Continue and Discard. (Uploaded logos aren't kept in a draft.)
   ========================= */
const DRAFT_KINDS = {tournament:{label:'tournament', open:()=>openCreateTournament()}, friendly:{label:'friendly', open:()=>openFriendlyModal()}};
const FORM_DRAFT = {kind:null, base:'', timer:0};
const draftKey = kind => 'mg-form-draft-'+kind;
function readDraft(kind){ try{ return JSON.parse(localStorage.getItem(draftKey(kind)) || 'null') }catch{ return null } }
function clearDraft(kind){ try{ localStorage.removeItem(draftKey(kind)) }catch{} if(FORM_DRAFT.kind===kind) FORM_DRAFT.kind = null }
function formSnapshot(){
  const m = document.querySelector('#modal .modal'); if(!m) return null;
  const v = {}, lists = {};
  m.querySelectorAll('input[id],select[id],textarea[id]').forEach(el=>{ if(el.type==='file' || el.type==='search') return; v[el.id] = el.type==='checkbox' ? el.checked : el.value });
  m.querySelectorAll('.player-check-list[id]').forEach(l=>{ lists[l.id] = [...l.querySelectorAll('input[type=checkbox]:checked')].map(c=>c.value) });
  return {v, lists, mode: FORM_DRAFT.kind==='friendly' ? FR_FORM?.mode : undefined};
}
/* Saves only when the form differs from how it opened; an untouched form leaves no draft. */
function saveFormDraft(){
  const kind = FORM_DRAFT.kind; if(!kind) return;
  const snap = formSnapshot(); if(!snap) return;
  const body = JSON.stringify(snap);
  if(body===FORM_DRAFT.base){ try{ localStorage.removeItem(draftKey(kind)) }catch{} return }   // back to how it opened
  try{ localStorage.setItem(draftKey(kind), JSON.stringify({...snap, at:new Date().toISOString(), label:String(snap.v.t_name || snap.v.fr_name || '').trim()})) }catch{}
}
function startFormDraft(kind, restored){
  FORM_DRAFT.kind = kind;
  const m = document.querySelector('#modal .modal'); if(!m) return;
  FORM_DRAFT.base = restored ? '' : JSON.stringify(formSnapshot());
  const later = () => { clearTimeout(FORM_DRAFT.timer); FORM_DRAFT.timer = setTimeout(saveFormDraft, 300) };
  m.addEventListener('input', later); m.addEventListener('change', later);
  m.addEventListener('click', e=>{ if(e.target.closest('.seg, .fr-chip button, .btn-ghost')) later() });
}
function restoreFormDraft(snap){
  Object.entries(snap.v||{}).forEach(([id,val])=>{ const el = document.getElementById(id); if(!el || el.type==='file') return; if(el.type==='checkbox') el.checked = !!val; else el.value = val });
  Object.entries(snap.lists||{}).forEach(([id,vals])=>{ const l = document.getElementById(id); if(!l) return; const on = new Set(vals);
    l.querySelectorAll('input[type=checkbox]').forEach(c=>{ c.checked = on.has(c.value); c.closest('.player-check-item')?.classList.toggle('selected', c.checked) }) });
}
const draftBanner = (kind, d) => `<div class="draft-note" role="status">${ICON.calendar}<div><b>Continuing your unsaved ${DRAFT_KINDS[kind].label}</b><span>Saved ${fmtDateTime(localDT(new Date(d.at)))}. Logos need uploading again.</span></div><button type="button" class="btn btn-ghost btn-sm" onclick="discardDraft('${kind}', true)">Start fresh</button></div>`;
function saveDraftAndClose(){ const kind = FORM_DRAFT.kind; saveFormDraft(); const d = readDraft(kind);
  FORM_DRAFT.kind = null; closeModal(); toast(d ? 'Draft saved. Continue it from Tournaments.' : 'Nothing to save yet'); if(currentView==='tournaments') rerender() }
async function discardDraft(kind, reopen){
  if(!reopen){ const ok = await confirmDialog('Discard draft', `Delete this unsaved ${DRAFT_KINDS[kind].label}? This can't be undone.`, 'Discard'); if(!ok) return }
  clearDraft(kind);
  if(reopen){ closeModal(); DRAFT_KINDS[kind].open() } else rerender();
}
function draftsStripHTML(){
  if(!isAdmin()) return '';
  const rows = Object.keys(DRAFT_KINDS).map(k=>[k, readDraft(k)]).filter(([,d])=>d);
  if(!rows.length) return '';
  return `<div class="draft-strip">${rows.map(([k,d])=>`<div class="draft-row">
      <span class="draft-ic">${k==='friendly' ? ICON.users : ICON.trophy}</span>
      <div class="draft-txt"><b>${esc(d.label || `Untitled ${DRAFT_KINDS[k].label}`)}</b><span>Unfinished ${DRAFT_KINDS[k].label} · saved ${fmtDateTime(localDT(new Date(d.at)))}</span></div>
      <div class="draft-acts"><button type="button" class="btn btn-ghost btn-sm" onclick="discardDraft('${k}')">Discard</button><button type="button" class="btn btn-primary btn-sm" onclick="DRAFT_KINDS['${k}'].open()">Continue</button></div>
    </div>`).join('')}</div>`;
}
window.addEventListener('pagehide', saveFormDraft);
/* No pinch or double-tap zoom anywhere (Safari on iPhone ignores the page setting, so it is blocked here too).
   The photo cropper has its own zoom slider and drag. */
['gesturestart','gesturechange','gestureend'].forEach(ev=>document.addEventListener(ev, e=>e.preventDefault(), {passive:false}));
document.addEventListener('touchmove', e=>{ if(e.touches.length>1) e.preventDefault() }, {passive:false});
document.addEventListener('visibilitychange', ()=>{ if(document.visibilityState==='hidden') saveFormDraft() });

/* =========================
   CREATE TOURNAMENT
   ========================= */
/* ---- Form building blocks (create forms) ----
   choiceHTML: a row of buttons that sets a hidden <select>. Easier to tap than a dropdown; drafts and saving still read the select. */
function choiceHTML(id, opts, cur, cls='', onchange=''){
  return `<select id="${id}" class="nf-hidden" tabindex="-1" aria-hidden="true" onchange="${onchange}${onchange?';':''}nfSync()">${opts.map(([v,l])=>`<option value="${v}" ${v===cur?'selected':''}>${esc(l)}</option>`).join('')}</select>
    <div class="nf-choice ${cls}" role="radiogroup">${opts.map(([v,l,sub,icon])=>`<button type="button" class="nf-opt ${v===cur?'on':''}" role="radio" aria-checked="${v===cur}" data-for="${id}" data-v="${v}" onclick="nfPick('${id}','${v}')">${icon?`<span class="nf-opt-ic">${ic(icon,20)}</span>`:''}<span class="nf-opt-t"><b>${l}</b>${sub?`<small>${sub}</small>`:''}</span></button>`).join('')}</div>`;
}
function nfPick(id, v){ const sel = document.getElementById(id); if(!sel || sel.value===v) return nfSync(); sel.value = v; sel.dispatchEvent(new Event('change', {bubbles:true})) }
function nfSync(){ document.querySelectorAll('.nf-opt[data-for]').forEach(b=>{ const sel = document.getElementById(b.dataset.for), on = !!sel && sel.value===b.dataset.v; b.classList.toggle('on', on); b.setAttribute('aria-checked', on) }) }
const nfHead = (icon, title, sub) => `<header class="nf-h"><span class="nf-h-ic">${ic(icon,18)}</span><div><h3>${title}</h3>${sub?`<p>${sub}</p>`:''}</div></header>`;
/* After a draft is restored: open "more" sections that hold something. */
function nfOpenFilled(){ document.querySelectorAll('#modal details.nf-more').forEach(d=>{ if([...d.querySelectorAll('textarea, input:not([type=checkbox])')].some(x=>x.value.trim())) d.open = true }) }

function openCreateTournament(){
  if(!isAdmin()){ toast('Admin access required', true); return }
  const draft = readDraft('tournament');
  const players = STORE.players, stats = calculateAllStats();
  openModal(`
    <div class="modal-head">
      <div><div class="modal-title">New tournament</div><div class="text-sm text-muted">Only the name is needed now. Groups and deadlines come later, when you start it.</div></div>
      <button class="btn btn-ghost btn-icon" onclick="closeModal()" aria-label="Close">${ICON_X}</button>
    </div>
    <div class="modal-body nf">
      ${draft ? draftBanner('tournament', draft) : ''}
      <section class="nf-sec">
        ${nfHead('trophy','Basics','Name and logo')}
        <div class="form-group"><label class="form-label" for="t_name">Tournament name</label>
          <input class="form-input" id="t_name" placeholder="e.g. Milandhoo Champions League Season 5" maxlength="80"></div>
        ${imageFieldHTML('tlogo', 'Logo (optional)', 'Shown on the tournament page, cards and exports.')}
      </section>

      <section class="nf-sec">
        ${nfHead('layout-grid','Format','How the tournament is played')}
        ${choiceHTML('t_format', [['group_knockout','Groups + knockout','Groups first, then a bracket','layout-grid'],['league','League','Everyone plays everyone','list-ordered'],['single_elimination','Knockout','Straight into a bracket','swords']], 'group_knockout', 'tiles', 'toggleFormatFields()')}
        <div id="format-group_knockout"><p class="nf-note">${ic('info',16)}<span>You set the groups, qualifiers and deadlines when you start the tournament, once you know how many players joined.</span></p></div>
        <div id="format-league" class="hidden">
          <span class="form-label">Rounds</span>
          ${choiceHTML('t_league_rounds', [['1','Once','Every pair plays one match'],['2','Home and away','Every pair plays twice']], '1')}
        </div>
        <div id="format-knockout-opts" class="nf-stack">
          <div><span class="form-label">Knockout matches</span>
            ${choiceHTML('t_ko', [['single','Single match'],['bo3','Best of 3'],['2leg','2 legs']], 'single', 'pills')}</div>
          <div class="form-group"><span class="form-label">Bracket</span>
            ${choiceHTML('t_seeding', [['dynamic','Seeded','Group winners meet runners-up','list-ordered'],['random','Random','Anyone can meet anyone','dices']], 'dynamic', 'tiles two')}</div>
          <div><span class="form-label">Final</span>
            ${choiceHTML('t_final', [['','Same as other rounds'],['single','Single match'],['2leg','2 legs'],['bo3','Best of 3']], '', 'pills')}</div>
          <div><span class="form-label">3rd place match</span>
            ${choiceHTML('t_third', [['','No'],['1','Yes, semi-final losers play']], '', 'pills')}</div>
        </div>
      </section>

      <section class="nf-sec">
        ${nfHead('user-plus','Registration','How players join')}
        ${regSettingsHTML('t', {selfReg:true, _new:true})}
      </section>

      <section class="nf-sec">
        ${nfHead('award','Prizes','Optional')}
        <div class="nf-prizes">
          ${[['1','Champion','e.g. 5000 MVR','gold'],['2','Runner-up','e.g. 2500 MVR','silver'],['3','Third place','e.g. 1000 MVR','bronze']].map(([n,l,ph,c])=>`<label class="nf-prize" for="t_prize_${n}"><span class="nf-prize-l"><span class="nf-rank ${c}">${n}</span>${l}</span><input class="form-input" id="t_prize_${n}" placeholder="${ph}"></label>`).join('')}
        </div>
      </section>

      <section class="nf-sec">
        ${nfHead('eye','Visibility','Who can see it')}
        ${choiceHTML('t_status', [['open','Everyone','Shows in the app straight away','globe'],['draft','Organisers only','Keep it hidden as a draft','lock']], 'open', 'tiles two')}
        <details class="nf-more"><summary>${ic('chevron-down',16)}Add a description</summary>
          <textarea class="form-textarea" id="t_desc" placeholder="Anything players should know"></textarea>
        </details>
      </section>

      <section class="nf-sec">
        ${nfHead('users','Players','Optional · players can also register themselves')}
        <details class="nf-more opt-parts"><summary>${ic('chevron-down',16)}Add players yourself <span class="nf-count" id="createPlayerList-summary">0 selected</span></summary>
          <div class="nf-pick-bar">
            <input class="form-input" type="search" placeholder="Search players" aria-label="Search players" oninput="nfFilterList('createPlayerList', this.value)">
            <button type="button" class="btn btn-ghost btn-sm" onclick="toggleAllChecks('createPlayerList', true)">Select all</button>
            <button type="button" class="btn btn-ghost btn-sm" onclick="toggleAllChecks('createPlayerList', false)">Clear</button>
          </div>
          <div class="player-check-list" id="createPlayerList" style="max-height:300px">
            ${players.map(p=>`
              <label class="player-check-item" data-nm="${esc(p.name.toLowerCase())}">
                <input type="checkbox" value="${p.id}" onchange="toggleCheckItem(this,'createPlayerList')">
                ${renderAvatar(p, 34)}
                <div class="info"><div class="name">${esc(p.name)}</div><div class="meta">${stats[p.id].matches} matches · ${stats[p.id].winPct}% win</div></div>
              </label>`).join('')}
            ${players.length===0?'<div class="empty"><div class="empty-title">No players yet</div><div class="text-sm">Add players from the Players page first.</div></div>':''}
          </div>
        </details>
      </section>
    </div>
    <div class="modal-foot">
      <button class="btn btn-secondary" onclick="saveDraftAndClose()">Save draft</button>
      <button class="btn btn-primary" onclick="saveTournament()">Create tournament</button>
    </div>`, 'xl');
  toggleFormatFields();
  initImageField('tlogo', LOGO_OPTS, null);
  if(draft){ restoreFormDraft(draft); toggleFormatFields(); updateConfigHelper(); updateSelectionSummary('createPlayerList'); nfOpenFilled() }
  nfSync();
  startFormDraft('tournament', !!draft);
}
function nfFilterList(id, q){ q = q.trim().toLowerCase(); document.querySelectorAll(`#${id} .player-check-item`).forEach(el=>el.classList.toggle('hidden', !!q && !(el.dataset.nm||'').includes(q))) }

function toggleCheckItem(cb, listId){
  cb.closest('.player-check-item').classList.toggle('selected', cb.checked);
  updateSelectionSummary(listId);
}
function toggleAllChecks(listId, state){
  document.querySelectorAll(`#${listId} input[type="checkbox"]`).forEach(cb=>{ cb.checked = state; cb.closest('.player-check-item').classList.toggle('selected', state) });
  updateSelectionSummary(listId);
}
function updateSelectionSummary(listId){
  const n = document.querySelectorAll(`#${listId} input[type="checkbox"]:checked`).length;
  const el = document.getElementById(listId+'-summary');
  if(el) el.innerHTML = el.classList.contains('nf-count') ? `${n} selected` : `<strong>Selected:</strong> ${n} player${n!==1?'s':''}`;
  if(listId==='createPlayerList') updateConfigHelper();
}

function updateConfigHelper(){
  const el = document.getElementById('configHelper');
  if(!el || document.getElementById('t_format')?.value!=='group_knockout') return;
  const numGroups = Math.max(1, parseInt(document.getElementById('t_groups').value)||1);
  const qualify = Math.max(1, parseInt(document.getElementById('t_qualify').value)||1);
  const count = document.querySelectorAll('#createPlayerList input[type="checkbox"]:checked').length;
  if(count===0){ el.innerHTML = `<strong>Select participants</strong> below to preview the group split.`; return }
  const dist = distributePlayersToGroups(count, numGroups);
  const totalQ = dist.reduce((s,size)=>s+Math.min(size, qualify), 0);
  const bracket = nextPow2(totalQ);
  const warn = dist.some(s=>s<qualify) ? `<br>${ICON_WARN} Some groups have fewer players than qualifiers.` : '';
  el.innerHTML = `
    <strong>Configuration Preview</strong><br>
    • Participants: <strong>${count} players</strong><br>
    • Group sizes: <strong>${dist.join(', ')}</strong>${dist.some(x=>x!==dist[0])?' (uneven)':''}<br>
    • Group matches: <strong>${dist.reduce((s,n)=>s+n*(n-1)/2,0)}</strong><br>
    • Qualifiers: <strong>${totalQ}</strong> → knockout bracket of <strong>${bracket}</strong>${bracket>totalQ?` (${bracket-totalQ} bye${bracket-totalQ>1?'s':''} for top seeds)`:''}${warn}`;
}

function toggleFormatFields(){
  const f = document.getElementById('t_format').value;
  ['group_knockout','league'].forEach(x=>document.getElementById('format-'+x).classList.toggle('hidden', x!==f));
  document.getElementById('format-knockout-opts').classList.toggle('hidden', f==='league');
  const seedSel = document.getElementById('t_seeding');
  if(seedSel) seedSel.closest('.form-group').classList.toggle('hidden', f!=='group_knockout');
  updateConfigHelper();
  nfSync();
}

function saveTournament(){
  const name = cleanText(document.getElementById('t_name').value);
  if(!name){ toast('Enter a tournament name', true); return }
  const format = document.getElementById('t_format').value;
  const checked = Array.from(document.querySelectorAll('#createPlayerList input[type="checkbox"]:checked')).map(cb=>cb.value);
  // Start date, groups, qualifiers and deadlines are chosen when the tournament is started.
  const t = {
    id: uid(), name, date: '', startDateTime: '', groupDeadline: '',
    format,
    prize: { champion: document.getElementById('t_prize_1').value.trim(), runnerUp: document.getElementById('t_prize_2').value.trim(), thirdPlace: document.getElementById('t_prize_3').value.trim() },
    status: document.getElementById('t_status').value,
    description: document.getElementById('t_desc').value.trim(),
    registrations: checked.map(pid=>({playerId:pid, date:new Date().toISOString()})),
    createdAt: new Date().toISOString()
  };
  applyImage(t, 'logo', imageFieldValue('tlogo'));
  readRegSettings('t', t);
  if(format==='group_knockout') t.seeding = document.getElementById('t_seeding').value;
  if(format!=='league'){ t.knockoutFormat = document.getElementById('t_ko').value; const ff = document.getElementById('t_final')?.value || ''; if(ff && ff!==t.knockoutFormat) t.finalFormat = ff; if(document.getElementById('t_third')?.value) t.thirdPlaceMatch = true }
  if(format==='league') t.leagueRounds = parseInt(document.getElementById('t_league_rounds').value);
  t.rules = defaultRulesFor(t);   // the standard rules; groups, qualifiers and deadlines fill in once they are set
  const tourneys = DB.get('tournaments');
  tourneys.unshift(t);
  DB.set('tournaments', tourneys);
  clearDraft('tournament');
  closeModal();
  navigate('tournament-detail', t.id);
  toast(t.selfReg ? 'Tournament created · Registration is open' : `Tournament created with ${checked.length} participant${checked.length!==1?'s':''}`);
}

/* =========================
   FRIENDLY TOURNAMENTS
   Two teams play each other.
   · Team vs Team ('vs'): every player is drawn against a player of the other team. Each tie is 2 legs and every
     tie won is 1 point for the team, so the final score reads e.g. Team MG 8–7 Team X.
   · Knockout ('ko'): 4v4, 8v8 or 16v16. The first round always pairs players from different teams.
   Players come from the player profiles or are typed in (guests, stored on the tournament).
   Friendlies count on the leaderboard (matches + champion bonus) and in the Hall of Fame (friendly wins), not in head-to-head.
   ========================= */
const FR_ROUND = 'Ties';
const isFriendly = t => !!t?.friendly;
const frMode = t => t?.friendly?.mode || '';
/* Export subtitle for a friendly, e.g. "8v8 Friendly knockout tournament". */
const frKindLabel = t => { const n = t?.friendly?.size || ''; return `${n ? `${n}v${n} ` : ''}Friendly ${frMode(t)==='vs' ? 'team vs team' : 'knockout tournament'}` };
const isGuest = id => typeof id==='string' && id.startsWith('gx-');
function guestName(id){ for(const t of STORE.tournaments){ const n = t.guests?.[id]; if(n) return n } return '' }
const frTeams = t => t?.friendly?.teams || [];
/* The winning team of a completed Team vs Team friendly: {idx (-1 when level), name, score "8–0"}. */
function frWinner(t){
  if(!isFriendly(t) || frMode(t)!=='vs' || t.status!=='completed') return null;
  const res = t.friendly.result || frScore(t).ties, idx = res[0]>res[1] ? 0 : res[1]>res[0] ? 1 : -1;
  return {idx, name: idx>=0 ? frTeamName(t, idx) : '', score: `${res[Math.max(idx,0)]}–${res[idx===1?0:1]}`};
}
function frTeamOf(t, pid){ return frTeams(t).findIndex(tm=>(tm.players||[]).includes(pid)) }
function frTeamName(t, i){ return frTeams(t)[i]?.name || (i ? 'Team B' : 'Team A') }
const frDot = (t, pid) => { if(!isFriendly(t)) return ''; const i = frTeamOf(t, pid); return i<0 ? '' : `<i class="tm-dot tm-${i}" aria-hidden="true"></i>` };
/* A team's crest: its uploaded logo, or its initials in the team colour (Team MG → MG, Team Faafu → FA). */
function frInitials(name){
  const w = String(name||'').replace(/\bteam\b/ig,'').trim().split(/\s+/).filter(Boolean);
  if(!w.length) return '?';
  if(w.length===1) return (w[0].length<=3 ? w[0] : w[0].slice(0,2)).toUpperCase();
  return (w[0][0] + w[1][0]).toUpperCase();
}
function frCrest(t, i, size, cls=''){
  const tm = frTeams(t)[i] || {};
  const st = `style="--cs:${size}"`;
  return tm.logo && isImgSrc(tm.logo)
    ? `<span class="fr-crest img ${cls}" ${st}><img src="${esc(tm.logo)}"${imgAttrs(tm.logo)} alt=""></span>`
    : `<span class="fr-crest tm-bg-${i} ${cls}" ${st} aria-hidden="true">${esc(frInitials(tm.name))}</span>`;
}
/* Small team mark for chips and legends: the logo when there is one, otherwise the team-colour dot. */
const frMark = (t, i) => frTeams(t)[i]?.logo ? frCrest(t, i, '20px', 'mini') : `<i class="tm-dot tm-${i}" aria-hidden="true"></i>`;
const TEAM_LOGO_OPTS = {shape:'square', fit:'contain', out:320, rec:IMG_SIZES.logo};
function tFormat(t){
  if(!isFriendly(t)) return formatLabel(t.format);
  const n = t.friendly.size;
  return frMode(t)==='vs' ? `Friendly · ${n}v${n}` : `Friendly · ${n}v${n} Knockout`;
}
/* Ties won by each team (Team vs Team), goals per team (every leg and tie-breaker), and progress. */
function frScore(t){
  const s = {ties:[0,0], goals:[0,0], decided:0, total:0};
  (t.knockoutBracket||[]).flat().forEach(m=>{
    if(!m || m.isBye || !m.team1 || !m.team2) return;
    const a = frTeamOf(t, m.team1), b = frTeamOf(t, m.team2);
    if(a<0 || b<0) return;
    s.total++;
    if(m.winner){ s.decided++; if(frMode(t)==='vs') s.ties[m.winner===m.team1 ? a : b]++ }
    koLegs(t, m).forEach(l=>{ if(hasScore(l[0]) && hasScore(l[1])){ s.goals[a] += +l[0]; s.goals[b] += +l[1] } });
    if(m.tb && hasScore(m.tb.a) && hasScore(m.tb.b)){ s.goals[a] += +m.tb.a; s.goals[b] += +m.tb.b }
  });
  return s;
}
const frLead = s => s.ties[0]===s.ties[1] ? -1 : s.ties[0] > s.ties[1] ? 0 : 1;

/* The draw. Team vs Team: one round of ties, Team A's player always listed first. Knockout: a full bracket whose
   first round is all cross-team ties, in random order. */
function drawFriendly(t){
  const [A, B] = frTeams(t).map(tm=>shuffle(tm.players||[]));
  const pairs = shuffle(A.map((a,i)=>[a, B[i]]));
  if(frMode(t)==='vs'){
    t.knockoutBracket = [pairs.map(([a,b])=>{ const m = emptyMatch(); m.team1 = a; m.team2 = b; m.round = FR_ROUND; m.label = ''; return m })];
  } else {
    const r1 = pairs.map(([a,b])=>{ const m = emptyMatch(); const flip = Math.random()<.5; m.team1 = flip ? b : a; m.team2 = flip ? a : b; m.label = 'Match'; return m });
    const rounds = [r1]; let c = r1.length;
    while(c>1){ c /= 2; rounds.push(Array.from({length:c}, emptyMatch)) }
    rounds.forEach(r=>{ const l = roundLabel(r.length); r.forEach(m=>{ m.round = l; if(!m.label) m.label = l==='Final' ? 'Final' : 'Winners advance' }) });
    propagateBracket(rounds);
    t.knockoutBracket = rounds;
    ensureThirdMatch(t);
  }
  t.knockoutDrawn = true;
}

/* ---- Create / edit the teams ---- */
let FR_FORM = null;
function openFriendlyModal(tid){
  if(!isAdmin()){ toast('Admin access required', true); return }
  const t = tid ? STORE.tournaments.find(x=>x.id===tid) : null;
  const draft = t ? null : readDraft('friendly');
  if(t && t.knockoutDrawn){ toast('The draw is made, so the teams are fixed. Team names can be changed in Edit settings.', true); return }
  const f = t?.friendly || {mode:'vs', size:15, teams:[{name:'Team MG', source:'profiles', players:[]}, {name:'', source:'names', players:[]}]};
  FR_FORM = {mode: f.mode};
  const dl = t ? (t.rules?.roundDeadlines||{})[frFirstRound(f.mode, f.size)] || '' : localDT(new Date(Date.now()+3*864e5)).slice(0,10)+'T23:59';
  const team = i => {
    const tm = f.teams[i] || {}, src = tm.source || (i ? 'names' : 'profiles');
    const picked = new Set(src==='profiles' ? tm.players||[] : []);
    const names = src==='names' ? (tm.players||[]).map(id=>t?.guests?.[id] || guestName(id)).join('\n') : '';
    return `<fieldset class="fr-tf">
      <legend><i class="tm-dot tm-${i}" aria-hidden="true"></i>Team ${i ? 'B' : 'A'}</legend>
      <div class="form-group"><label class="form-label" for="fr_n${i}">Team name</label><input class="form-input" id="fr_n${i}" maxlength="40" value="${esc(tm.name||'')}" placeholder="${i ? 'e.g. Team Faafu' : 'Team MG'}"></div>
      ${imageFieldHTML('frlogo'+i, 'Team logo (optional)', 'Shown on the scoreboard and exports. A square logo works best.')}
      <div class="segmented fr-src" role="group" aria-label="Team ${i?'B':'A'} players">
        <button type="button" class="seg ${src==='profiles'?'active':''}" aria-pressed="${src==='profiles'}" onclick="frSource(${i},'profiles')">From player profiles</button>
        <button type="button" class="seg ${src==='names'?'active':''}" aria-pressed="${src==='names'}" onclick="frSource(${i},'names')">Type names</button>
      </div>
      <input type="hidden" id="fr_src${i}" value="${src}">
      <div id="fr_pp${i}" class="${src==='profiles'?'':'hidden'}">
        <div class="fr-chips" id="fr_sel${i}" aria-live="polite"></div>
        <input class="form-input fr-search" type="search" placeholder="Search players" aria-label="Search players" oninput="frFilter(${i}, this.value)">
        <div class="player-check-list fr-list" id="fr_list${i}">
          ${STORE.players.map(p=>`<label class="player-check-item ${picked.has(p.id)?'selected':''}" data-nm="${esc(p.name.toLowerCase())}">
            <input type="checkbox" value="${p.id}" ${picked.has(p.id)?'checked':''} onchange="this.closest('.player-check-item').classList.toggle('selected', this.checked); frCount()">
            ${renderAvatar(p, 30)}<div class="info"><div class="name">${esc(p.name)}</div></div></label>`).join('')}
        </div>
      </div>
      <div id="fr_tx${i}" class="${src==='names'?'':'hidden'}">
        <textarea class="nf-hidden" id="fr_names${i}" tabindex="-1" aria-hidden="true">${esc(names)}</textarea>
        <ol class="fr-nlist" id="fr_nl${i}" aria-label="Team ${i?'B':'A'} players"></ol>
        <div class="fr-nadd"><input class="form-input" id="fr_ni${i}" placeholder="Type a player's name" autocomplete="off" enterkeyhint="next" aria-label="Add a player to Team ${i?'B':'A'}" onkeydown="if(event.key==='Enter'&&!event.isComposing){event.preventDefault();frNameAdd(${i})}" onpaste="setTimeout(()=>{ if(/\n/.test(this.value)) frNameAdd(${i}) },0)"><button type="button" class="btn btn-secondary" onclick="frNameAdd(${i})">${ic('plus',16)}<span>Add</span></button></div>
      </div>
      <div class="fr-count" id="fr_c${i}" role="status"></div>
    </fieldset>`;
  };
  openModal(`
    <div class="modal-head"><div><div class="modal-title">${t ? 'Edit friendly teams' : 'New friendly'}</div><div class="text-sm text-muted">Two teams play each other. The draw is made when you start it.</div></div><button type="button" class="btn btn-ghost btn-icon" onclick="closeModal()" aria-label="Close">${ICON_X}</button></div>
    <div class="modal-body nf">
      ${draft ? draftBanner('friendly', draft) : ''}
      <section class="nf-sec">
        ${nfHead('handshake','Basics', t ? 'Name' : 'Name and logo')}
        <div class="form-group"><label class="form-label" for="fr_name">Name</label><input class="form-input" id="fr_name" maxlength="80" value="${esc(t?.name||'')}" placeholder="e.g. MG vs Faafu Friendly"></div>
        ${t ? '' : imageFieldHTML('tlogo', 'Logo (optional)', 'Shown on the page and on exports.')}
      </section>

      <section class="nf-sec">
        ${nfHead('layout-grid','Format','How the teams meet')}
        <div class="nf-choice tiles two fr-mode" role="radiogroup" aria-label="Format">
          <button type="button" class="seg nf-opt ${f.mode==='vs'?'active':''}" role="radio" aria-checked="${f.mode==='vs'}" onclick="frSetMode('vs')"><span class="nf-opt-ic">${ic('swords',20)}</span><span class="nf-opt-t"><b>Team vs Team</b><small>Every player meets one from the other team</small></span></button>
          <button type="button" class="seg nf-opt ${f.mode==='ko'?'active':''}" role="radio" aria-checked="${f.mode==='ko'}" onclick="frSetMode('ko')"><span class="nf-opt-ic">${ic('trophy',20)}</span><span class="nf-opt-t"><b>Knockout</b><small>One bracket for both teams</small></span></button>
        </div>
        <p class="nf-note">${ic('info',16)}<span id="fr_note"></span></p>
        <div class="nf-grid">
          <div class="form-group fr-vs-only"><label class="form-label" for="fr_size">Players per team</label>
            <div class="nf-step"><button type="button" class="nf-step-b" aria-label="One fewer" onclick="frStep(-1)">${ic('minus',18)}</button><input class="form-input" type="number" id="fr_size" min="1" max="40" inputmode="numeric" value="${f.mode==='vs' ? f.size : 15}" oninput="frCount()"><button type="button" class="nf-step-b" aria-label="One more" onclick="frStep(1)">${ic('plus',18)}</button></div>
            <div class="nf-presets">${[5,8,10,11,15,20].map(n=>`<button type="button" class="nf-preset" data-n="${n}" onclick="frStep(0,${n})">${n}</button>`).join('')}</div></div>
          <div class="form-group fr-ko-only"><span class="form-label">Players per team</span>
            ${choiceHTML('fr_ksize', [4,8,16].map(n=>[String(n), `${n}v${n}`, `${n*2} players`]), f.mode==='ko' ? String(f.size) : '8', 'pills', 'frCount()')}</div>
          <div class="form-group"><label class="form-label" for="fr_dl_d">Deadline (optional)</label>${dtField('fr_dl', dl)}</div>
        </div>
        <div class="fr-ko-only nf-stack">
          <div><span class="form-label">Matches</span>
            ${choiceHTML('fr_ko', [['2leg','2 legs'],['single','Single match'],['bo3','Best of 3']], t?.knockoutFormat||'2leg', 'pills')}</div>
          <div><span class="form-label">Final</span>
            ${choiceHTML('fr_final', [['','Same as other rounds'],['single','Single match'],['2leg','2 legs'],['bo3','Best of 3']], t?.finalFormat||'', 'pills')}</div>
          <div><span class="form-label">3rd place match</span>
            ${choiceHTML('fr_third', [['','No'],['1','Yes, semi-final losers play']], t?.thirdPlaceMatch ? '1' : '', 'pills')}</div>
        </div>
      </section>

      <section class="nf-sec">
        ${nfHead('users','Teams','Pick player profiles, or type names for guests')}
        <div class="fr-tgrid">${team(0)}${team(1)}</div>
      </section>

      ${t ? '' : `<section class="nf-sec">
        ${nfHead('eye','Visibility','Who can see it')}
        ${choiceHTML('fr_status', [['open','Everyone','Shows in the app straight away','globe'],['draft','Organisers only','Keep it hidden as a draft','lock']], 'open', 'tiles two')}
        <details class="nf-more"><summary>${ic('chevron-down',16)}Add a description</summary>
          <textarea class="form-textarea" id="fr_desc" rows="3" placeholder="Anything players should know"></textarea>
        </details>
      </section>`}
    </div>
    <div class="modal-foot">
      <button type="button" class="btn btn-secondary" onclick="${t ? 'closeModal()' : 'saveDraftAndClose()'}">${t ? 'Cancel' : 'Save draft'}</button>
      <button type="button" class="btn btn-primary" onclick="saveFriendly(${t ? `'${t.id}'` : ''})">${t ? 'Save teams' : 'Create friendly'}</button>
    </div>`, 'xl');
  if(!t) initImageField('tlogo', LOGO_OPTS, null);
  [0,1].forEach(i=>{ const tm = f.teams[i] || {}; initImageField('frlogo'+i, TEAM_LOGO_OPTS, tm.logoSrc ? {src:tm.logoSrc, crop:tm.logoCrop} : tm.logo ? {image:tm.logo} : null) });
  if(draft){ restoreFormDraft(draft); [0,1].forEach(i=>frSource(i, draft.v['fr_src'+i] || (i ? 'names' : 'profiles'))) }
  frSetMode(draft?.mode || f.mode);
  if(draft) nfOpenFilled();
  nfSync();
  if(!t) startFormDraft('friendly', !!draft);
}
const frFirstRound = (mode, n) => mode==='vs' ? FR_ROUND : roundLabel(n);
const frSize = () => FR_FORM?.mode==='ko' ? +document.getElementById('fr_ksize').value : Math.max(1, Math.min(40, parseInt(document.getElementById('fr_size').value)||0));
function frSetMode(m){
  FR_FORM = {...(FR_FORM||{}), mode:m};
  document.querySelectorAll('.fr-mode .seg').forEach((b,i)=>{ const on = (i===0) === (m==='vs'); b.classList.toggle('active', on); b.classList.toggle('on', on); b.setAttribute('aria-checked', on) });
  document.querySelectorAll('.fr-vs-only').forEach(e=>e.classList.toggle('hidden', m!=='vs'));
  document.querySelectorAll('.fr-ko-only').forEach(e=>e.classList.toggle('hidden', m!=='ko'));
  const note = document.getElementById('fr_note');
  if(note) note.textContent = m==='vs'
    ? 'Every player is drawn against a player from the other team. Each tie is 2 legs; a level tie goes to a tie-breaker or penalties. Every tie won is 1 point for the team.'
    : 'A knockout bracket for both teams. In the first round every player faces a player from the other team.';
  frCount();
}
function frSource(i, src){
  document.getElementById('fr_src'+i).value = src;
  document.querySelectorAll(`#fr_pp${i}, #fr_tx${i}`).forEach(e=>e.classList.toggle('hidden', (e.id===`fr_pp${i}`) !== (src==='profiles')));
  document.querySelectorAll('.fr-src')[i].querySelectorAll('.seg').forEach((b,k)=>{ const on = (k===0) === (src==='profiles'); b.classList.toggle('active', on); b.setAttribute('aria-pressed', on) });
  frCount();
}
function frStep(d, to){
  const el = document.getElementById('fr_size'); if(!el) return;
  const n = to || Math.max(1, Math.min(40, (parseInt(el.value)||0) + d));
  el.value = n; el.dispatchEvent(new Event('input', {bubbles:true}));
}
/* Typed players: shown as a numbered list as they are added; the hidden textarea keeps them for saving and drafts. */
function frNames(i){ return (document.getElementById('fr_names'+i)?.value||'').split('\n').map(x=>x.trim().replace(/\s+/g,' ')).filter(Boolean) }
function frNamesSet(i, list){ const ta = document.getElementById('fr_names'+i); if(!ta) return; ta.value = list.join('\n'); ta.dispatchEvent(new Event('input', {bubbles:true})); frCount() }
function frNameAdd(i){
  const inp = document.getElementById('fr_ni'+i); if(!inp) return;
  const incoming = inp.value.split(/\n|,/).map(x=>x.trim().replace(/\s+/g,' ')).filter(Boolean);
  if(!incoming.length){ inp.focus(); return }
  const list = frNames(i), n = frSize(), low = list.map(x=>x.toLowerCase());
  const dup = incoming.find(x=>low.includes(x.toLowerCase()));
  const add = incoming.filter(x=>!low.includes(x.toLowerCase())).slice(0, Math.max(0, n - list.length));
  if(dup && !add.length){ toast(`${dup} is already in this team`, true); return }
  if(!add.length){ toast(`This team already has ${n} players`, true); return }
  frNamesSet(i, [...list, ...add]);
  inp.value = ''; inp.focus();
}
function frNameDel(i, k){ const list = frNames(i); list.splice(k, 1); frNamesSet(i, list) }
function frNamesRender(i){
  const box = document.getElementById('fr_nl'+i); if(!box) return;
  const list = frNames(i), n = frSize(), inp = document.getElementById('fr_ni'+i);
  box.innerHTML = list.map((nm,k)=>`<li><span class="fr-nn">${k+1}</span><span class="fr-nm">${esc(nm)}</span><button type="button" aria-label="Remove ${esc(nm)}" onclick="frNameDel(${i},${k})">${ICON_X}</button></li>`).join('');
  if(inp){ const full = list.length >= n; inp.disabled = full; inp.placeholder = full ? 'Team is full' : `Player ${list.length+1} of ${n}`; inp.closest('.fr-nadd')?.querySelector('button')?.toggleAttribute('disabled', full) }
}
function frFilter(i, q){ q = q.trim().toLowerCase(); document.querySelectorAll(`#fr_list${i} .player-check-item`).forEach(el=>el.classList.toggle('hidden', !!q && !el.dataset.nm.includes(q))) }
/* Players picked for a team in the form: profile ids, or typed names. */
function frPicked(i){
  if(document.getElementById('fr_src'+i).value==='profiles') return {ids:[...document.querySelectorAll(`#fr_list${i} input:checked`)].map(c=>c.value), names:[]};
  return {ids:[], names: document.getElementById('fr_names'+i).value.split('\n').map(s=>s.trim().replace(/\s+/g,' ')).filter(Boolean)};
}
/* Selected players as chips above the list; tapping × unticks them. */
function frChips(i){
  const box = document.getElementById('fr_sel'+i); if(!box) return;
  const ids = [...document.querySelectorAll(`#fr_list${i} input:checked`)].map(c=>c.value);
  box.innerHTML = ids.length ? ids.map(id=>{ const p = STORE.players.find(x=>x.id===id) || {name:playerName(id)}; return `<span class="fr-chip">${renderAvatar(p, 22)}<span>${esc(p.name)}</span><button type="button" aria-label="Remove ${esc(p.name)}" onclick="frUntick(${i},'${id}')">${ICON_X}</button></span>` }).join('') : '<span class="fr-chips-empty">No players selected yet</span>';
}
function frTeamLabel(i){ return document.getElementById('fr_n'+i)?.value.trim() || (i ? 'Team B' : 'Team A') }
function frUntick(i, id){ const c = document.querySelector(`#fr_list${i} input[value="${id}"]`); if(c){ c.checked = false; c.closest('.player-check-item').classList.remove('selected') } frCount() }
function frCount(){
  if(!document.getElementById('fr_c0')) return;
  [0,1].forEach(frChips);
  const n = frSize();
  document.querySelectorAll('.nf-preset').forEach(b=>b.classList.toggle('on', +b.dataset.n===n));
  [0,1].forEach(i=>{
    frNamesRender(i);
    // A full team can't take more; a player already in the other team can't be picked twice.
    const picked = [...document.querySelectorAll(`#fr_list${i} input:checked`)].length, full = picked >= n;
    const other = new Set([...document.querySelectorAll(`#fr_list${1-i} input:checked`)].map(c=>c.value));
    document.querySelectorAll(`#fr_list${i} .player-check-item`).forEach(row=>{
      const c = row.querySelector('input'), inOther = other.has(c.value), off = !c.checked && (full || inOther);
      c.disabled = off; row.classList.toggle('off', off);
      row.title = inOther && !c.checked ? `Already in ${frTeamLabel(1-i)}` : off ? 'This team is full' : '';
    });
  });
  [0,1].forEach(i=>{ const p = frPicked(i), k = p.ids.length + p.names.length, el = document.getElementById('fr_c'+i);
    el.className = 'fr-count ' + (k===n ? 'ok' : k>n ? 'over' : '');
    el.textContent = `${k} of ${n} players${k>n ? ` · remove ${k-n}` : k<n ? ` · add ${n-k} more` : ''}` });
}
function saveFriendly(tid){
  const name = cleanText(document.getElementById('fr_name').value);
  if(!name){ toast('Enter a name', true); return }
  const mode = FR_FORM?.mode || 'vs', n = frSize();
  const tnames = [0,1].map(i=>document.getElementById('fr_n'+i).value.trim());
  if(!tnames[0] || !tnames[1]){ toast('Enter both team names', true); return }
  if(tnames[0].toLowerCase()===tnames[1].toLowerCase()){ toast('The two teams need different names', true); return }
  const picks = [0,1].map(frPicked);
  for(const i of [0,1]){ const k = picks[i].ids.length + picks[i].names.length; if(k!==n){ toast(`${tnames[i]} needs exactly ${n} players (now ${k})`, true); return } }
  const both = picks[0].ids.filter(id=>picks[1].ids.includes(id));
  if(both.length){ toast(`${playerName(both[0])} is in both teams`, true); return }
  for(const i of [0,1]){ const low = picks[i].names.map(s=>s.toLowerCase()); const d = low.find((s,k)=>low.indexOf(s)!==k); if(d){ toast(`"${picks[i].names[low.indexOf(d)]}" is listed twice in ${tnames[i]}`, true); return } }
  const all = DB.get('tournaments');
  const t = tid ? all.find(x=>x.id===tid) : {id:uid(), createdAt:new Date().toISOString()};
  // Typed players keep their id when the same name is kept, so nothing else has to change.
  const oldIds = {}; Object.entries(t.guests||{}).forEach(([id,nm])=>{ oldIds[nm.toLowerCase()] = id });
  const guests = {};
  const teams = [0,1].map(i=>{
    const src = document.getElementById('fr_src'+i).value;
    const players = src==='profiles' ? picks[i].ids : picks[i].names.map(nm=>{ const id = oldIds[nm.toLowerCase()] && !guests[oldIds[nm.toLowerCase()]] ? oldIds[nm.toLowerCase()] : 'gx-'+uid(); guests[id] = nm; return id });
    const prev = (t.friendly?.teams || [])[i] || {};
    const team = {name: tnames[i], source: src, players};
    ['logo','logoSrc','logoCrop'].forEach(k=>{ if(prev[k]) team[k] = prev[k] });
    applyImage(team, 'logo', imageFieldValue('frlogo'+i));
    if(!team.logo){ delete team.logo; delete team.logoSrc; delete team.logoCrop }
    return team;
  });
  const dl = readDT('fr_dl');
  Object.assign(t, {
    name, format: mode==='vs' ? 'friendly' : 'single_elimination',
    friendly: {mode, size:n, teams}, guests,
    registrations: teams.flatMap(tm=>tm.players).map(pid=>({playerId:pid, date:new Date().toISOString()})),
    knockoutFormat: mode==='vs' ? '2leg' : document.getElementById('fr_ko').value,
  });
  if(!Object.keys(guests).length) delete t.guests;
  if(mode==='ko'){ const ff = document.getElementById('fr_final').value; if(ff && ff!==t.knockoutFormat) t.finalFormat = ff; else delete t.finalFormat; if(document.getElementById('fr_third').value) t.thirdPlaceMatch = true; else delete t.thirdPlaceMatch }
  else { delete t.finalFormat; delete t.thirdPlaceMatch }
  t.rules = {...(t.rules||{}), roundDeadlines: dl ? {[frFirstRound(mode, n)]: dl} : {}};
  if(!tid){
    const st = new Date(); st.setMinutes(0,0,0);
    Object.assign(t, {date: localDT(st).slice(0,10), startDateTime: localDT(st), groupDeadline:'', status: document.getElementById('fr_status').value,
      description: document.getElementById('fr_desc').value.trim(), prize:{}});
    applyImage(t, 'logo', imageFieldValue('tlogo'));
    all.unshift(t);
  }
  DB.set('tournaments', all);
  if(!tid) clearDraft('friendly');
  closeModal();
  if(tid) rerender(); else navigate('tournament-detail', t.id);
  toast(tid ? 'Teams saved' : `Friendly created · ${teams[0].name} vs ${teams[1].name}`);
}

/* ---- Views ---- */
function frBoardHTML(t, big){
  const s = frScore(t), lead = frLead(s), done = t.status==='completed' || (s.total && s.decided===s.total);
  // Crest and name on each side, the score in the middle.
  // A team name with a long word gets a smaller size so the word never splits.
  const longWord = [0,1].some(i=>frTeamName(t, i).split(/\s+/).some(w=>w.length>=8));
  const side = i => `<div class="fr-col ${done && lead===i ? 'win' : ''}">${frCrest(t, i, 'var(--crest)')}<b class="fr-tn ${longWord?'lw':''}">${esc(frTeamName(t, i))}</b></div>`;
  return `<section class="fr-board ${big?'big':''}" aria-label="Score">
    <div class="fr-board-row">${side(0)}<div class="fr-mid"><span class="fr-num tm-n0 ${done && lead===0?'w':''} ${lead===1?'trail':''}">${s.ties[0]}</span><em class="fr-dash">–</em><span class="fr-num tm-n1 ${done && lead===1?'w':''} ${lead===0?'trail':''}">${s.ties[1]}</span></div>${side(1)}</div>
    <div class="fr-board-sub">${s.total ? `${done ? (lead<0 ? 'Level' : `${esc(frTeamName(t, lead))} win`) : `${s.decided} of ${s.total} ties decided`} · Goals ${s.goals[0]}–${s.goals[1]}` : 'Ties are drawn when the friendly starts'}</div>
  </section>`;
}
function frLegendHTML(t){ return `<div class="fr-legend">${frTeams(t).map((tm,i)=>`<span>${frMark(t, i)}${esc(tm.name)} <small>${(tm.players||[]).length}</small></span>`).join('')}</div>` }
function renderTeamsTab(t, admin){
  const canEdit = admin && (t.status==='open' || t.status==='draft') && !t.knockoutDrawn;
  return `<div class="hof-bar"><div><h2 class="card-title">Teams</h2><div class="page-sub">${canEdit ? 'The draw is made when you start the friendly.' : `${t.friendly.size} players a side`}</div></div>
    <div class="hof-bar-actions">${canEdit ? `<button type="button" class="btn btn-secondary" onclick="openFriendlyModal('${t.id}')">Edit teams</button>` : ''}<button type="button" class="btn btn-primary" onclick="exportFriendlyTeams('${t.id}')">${ICON_DL} Export teams</button></div></div>
  <div class="fr-teams">${frTeams(t).map((tm,i)=>`<section class="card fr-team">
    <div class="fr-team-h">${frCrest(t, i, '44px')}<h3>${esc(tm.name)}</h3><span class="page-sub">${(tm.players||[]).length} players</span></div>
    <ol class="fr-roster">${(tm.players||[]).map((pid,k)=>`<li><span class="n">${k+1}</span>${renderAvatar(statPlayer(pid), 30)}<span class="nm">${esc(playerName(pid))}</span></li>`).join('')}</ol>
  </section>`).join('')}</div>`;
}
function renderTiesTab(t, admin){
  if(!t.knockoutDrawn) return frBoardHTML(t) + `<div class="card empty"><div class="empty-title">Ties not drawn yet</div><div class="text-sm">${admin ? 'Press Start friendly above. Every player is drawn against a player from the other team.' : 'The ties appear once the friendly starts.'}</div></div>`;
  return `${frBoardHTML(t)}
    ${koCardsHTML(t, admin)}
    <div class="round-export-section no-export">
      <div class="round-export-title">Export</div>
      <div class="ko-exports">
        <button type="button" class="btn btn-primary ko-export" onclick="exportRoundAsJPEG('${t.id}',0)">${ICON_DL} Fixtures &amp; results</button>
        ${t.status==='completed' ? `<button type="button" class="btn-soft" onclick="exportFriendlyPoster('${t.id}')">Result poster</button>` : ''}
      </div>
    </div>`;
}
function friendlyOverview(t){
  const vs = frMode(t)==='vs', n = t.friendly.size, s = frScore(t);
  const tiles = [
    statTile('users','tint-blue','Teams', `${n}v${n}`, `${frTeamName(t,0)} · ${frTeamName(t,1)}`),
    statTile('trophy','tint-gold','Format', `<span style="font-size:22px">${vs ? 'Team vs Team' : 'Knockout'}</span>`, vs ? '2 legs a tie · 1 point per tie won' : koFmtLabel(t)),
    statTile('check','tint-green', vs ? 'Ties decided' : 'Matches decided', s.total ? `${s.decided}/${s.total}` : '—', !s.total ? 'drawn at the start' : t.status==='completed' ? 'final' : 'so far'),
    statTile('ball','tint-purple','Goals', `${s.goals[0]}–${s.goals[1]}`, `${frTeamName(t,0)} – ${frTeamName(t,1)}`),
  ];
  const dl = (t.rules?.roundDeadlines||{})[frFirstRound(frMode(t), n)];
  return `${vs ? frBoardHTML(t, true) : (t.knockoutDrawn ? koPodiumHTML(t) : '')}
    <div class="grid grid-4">${tiles.join('')}</div>
    ${dl ? `<div class="deadline-notice"><div class="deadline-notice-icon">${ICON.calendar}</div><div class="deadline-notice-content"><div class="deadline-notice-title">Deadline</div><div class="deadline-notice-text">${fmtDateTime(dl)}</div></div></div>` : ''}
    ${t.status==='completed' ? `<div class="fr-poster-cta card"><div><b>Final result</b><div class="page-sub">${vs ? 'The final score as a poster, ready to share.' : 'The podium with each player\'s team, ready to share.'}</div></div><button type="button" class="btn btn-primary" onclick="exportFriendlyPoster('${t.id}')">${ICON_DL} Result poster</button></div>` : ''}`;
}
/* Team totals for the Stats tab and its export. */
function frStatsHTML(t){
  const s = frScore(t);
  const bar = (label, a, b) => { const tot = a+b || 1; return `<div class="fr-sbar"><div class="fr-sbar-h"><b>${a}</b><span>${label}</span><b>${b}</b></div><div class="fr-sbar-t"><i class="tm-0" style="width:${a/tot*100}%"></i><i class="tm-1" style="width:${b/tot*100}%"></i></div></div>` };
  return `<div class="st-card fr-stats">
    <div class="fr-stats-h"><span>${frCrest(t, 0, '30px')}${esc(frTeamName(t,0))}</span><span>${esc(frTeamName(t,1))}${frCrest(t, 1, '30px')}</span></div>
    ${bar('Goals scored', s.goals[0], s.goals[1])}
    ${frMode(t)==='vs' ? bar('Ties won', s.ties[0], s.ties[1]) : ''}
  </div>`;
}

/* ---- Knockout friendly → Team vs Team. The first-round matches become the ties exactly as they are:
   same pairings, same home/away order, every entered score, penalty and result kept. The later rounds are
   cancelled; they are kept aside in t.koCancelled so nothing is lost. ---- */
async function friendlyKoToVs(tid){
  const t0 = STORE.tournaments.find(x=>x.id===tid);
  if(!t0 || !isFriendly(t0) || frMode(t0)!=='ko' || !t0.knockoutBracket?.length) return;
  const first = t0.knockoutBracket[0], later = t0.knockoutBracket.slice(1).flat().filter(m=>m && (m.winner || koLegsAny(m))).length;
  const ok = await confirmDialog('Switch to Team vs Team',
    `The ${first.length} ${roundTitle(first, 0)} matches become the ${first.length} ties, with the same players and every entered result kept. Each tie won is 1 point for that team. The later knockout rounds are cancelled${later ? ` (${later} match${later>1?'es':''} with results there will no longer count)` : ''}.`, 'Switch');
  if(!ok) return;
  const {all, t} = getT(tid);
  const r0 = t.knockoutBracket[0], oldRound = r0[0]?.round;
  t.koCancelled = {at:new Date().toISOString(), rounds:t.knockoutBracket.slice(1), firstRound:oldRound};
  r0.forEach(m=>{ m.round = FR_ROUND; m.label = '' });
  t.knockoutBracket = [r0];
  t.friendly.mode = 'vs';
  t.thirdPlaceMatch = false;
  t.champion = t.runnerUp = t.thirdPlace = t.fourthPlace = null;
  const dl = {...(t.rules?.roundDeadlines||{})}, keep = oldRound && dl[oldRound];
  t.rules = {...(t.rules||{}), roundDeadlines: keep ? {[FR_ROUND]: keep} : {}};
  if(t.description) t.description = t.description.replace(/friendly knockout tournament/i, m=>m[0]==='F' ? 'Friendly team vs team tournament' : 'friendly team vs team tournament');
  DB.set('tournaments', all);
  currentTab = 'tab-ties'; rerender();
  toast('Switched to Team vs Team');
}

/* ---- Completing ---- */
async function completeFriendlyVs(tid){
  const t0 = STORE.tournaments.find(x=>x.id===tid), s = frScore(t0), left = s.total - s.decided;
  const w = s.ties[0]>s.ties[1] ? 0 : s.ties[1]>s.ties[0] ? 1 : -1;
  const ok = await confirmDialog('Complete friendly', `Final score: ${frTeamName(t0,0)} ${s.ties[0]}–${s.ties[1]} ${frTeamName(t0,1)}.${left ? ` ${left} tie${left>1?'s are':' is'} still undecided and won't count.` : ''}${w>=0 ? ` Every ${frTeamName(t0,w)} player with a profile goes into the Hall of Fame (Friendly win).` : ''}`, 'Complete');
  if(!ok) return;
  const {all, t} = getT(tid);
  t.status = 'completed'; t.completedAt = new Date().toISOString(); t.resultsAt = t.completedAt;
  t.friendly.result = s.ties;
  DB.set('tournaments', all); rerender();
  toast('Friendly completed');
}

/* ---- Team lists (one 1080 × 1350 page). Up to 16 a side the teams sit side by side; bigger teams are stacked,
   each roster split into columns. The text size grows until the page is full. ---- */
function exportFriendlyTeams(tid){
  if(!isAdmin()){ toast('Only organisers can export', true); return }
  const t = STORE.tournaments.find(x=>x.id===tid); if(!t) return;
  const n = Math.max(...frTeams(t).map(tm=>(tm.players||[]).length), 1);
  // Layout by team size: small teams stacked in 2 columns, 7–16 side by side, bigger teams stacked in 2 or 3 columns.
  const stacked = n <= 6 || n > 16, cols = n <= 6 ? 2 : n <= 16 ? 1 : n <= 24 ? 2 : 3;
  const team = i => { const tm = frTeams(t)[i] || {}, ps = tm.players || [], rows = Math.ceil(ps.length/cols) || 1;
    return `<section class="ftm">
      <div class="ftm-h">${frCrest(t, i, 'calc(56px*var(--z))')}<div><b>${esc(tm.name)}</b><span>${ps.length} players</span></div></div>
      <ol class="ftm-list ${cols===3?'c3':''}" style="grid-template-columns:repeat(${cols},minmax(0,1fr));grid-template-rows:repeat(${rows},1fr)">${ps.map((pid,k)=>`<li class="${k%rows===0?'top':''}"><span class="ftm-n">${k+1}</span><span class="ftm-av">${renderAvatar(statPlayer(pid), 40)}</span><span class="ftm-nm">${esc(playerName(pid))}</span></li>`).join('')}</ol>
    </section>` };
  EXPORT_CTX.zMax = 1.3; EXPORT_CTX.zMin = 0.56;   // very big teams may go a little smaller so everything stays on one page
  const page = fbSheet(t, 'Teams', frKindLabel(t), `<div class="ftm-wrap ${stacked?'stacked':''}">${team(0)}${team(1)}</div>`, 1, 1);
  return renderSheets([page], FB.w, `${slug(t.name)}_teams`);
}

/* ---- Result poster (1080 × 1350) ---- */
function exportFriendlyPoster(tid){
  if(!isAdmin()){ toast('Only organisers can export', true); return }
  const t = STORE.tournaments.find(x=>x.id===tid); if(!t) return;
  const s = frScore(t), vs = frMode(t)==='vs';
  let body;
  if(vs){
    const lead = frLead(s);
    // Team names are sized so their longest word fits the column; every word stays whole.
    const longest = Math.max(...[0,1].map(i=>Math.max(...frTeamName(t, i).split(/\s+/).map(w=>w.length))));
    const fs = Math.max(22, Math.min(38, Math.floor(190 / (longest*0.66))));
    const side = i => `<div class="fpo-team ${lead===i?'w':''}">${frCrest(t, i, 'calc(150px*var(--z))', 'fpo-crest')}<b style="font-size:calc(${fs}px*var(--z))">${esc(frTeamName(t, i))}</b></div>`;
    body = `<div class="fpo">
      <div class="fpo-board">${side(0)}<div class="fpo-sc"><span class="${lead===0?'w':''}">${s.ties[0]}</span><i>–</i><span class="${lead===1?'w':''}">${s.ties[1]}</span></div>${side(1)}</div>
      <div class="fpo-win">${lead<0 ? 'All square' : `${ICON.cup}<span>${esc(frTeamName(t, lead))} win</span>`}</div>
      <div class="fpo-facts">
        <div><span>Ties played</span><b>${s.decided}</b></div>
        <div><span>Goals</span><b>${s.goals[0]}–${s.goals[1]}</b></div>
        <div><span>Format</span><b>${t.friendly.size}v${t.friendly.size}</b></div>
      </div>
    </div>`;
  } else {
    const pl = resultPlacings(t);
    const c = t.champion || pl.champion, r = t.runnerUp || pl.runner_up, th = t.thirdPlace || pl.third;
    const step = (pid, k, medal, label) => `<div class="fpo-step s${k}">
      <div class="fpo-av">${renderAvatar(statPlayer(pid), k===1 ? 150 : 112)}<span class="fpo-medal">${medal}</span></div>
      <small>${label}</small><b>${pid ? esc(playerName(pid)) : 'TBD'}</b>
      ${pid && frTeamOf(t, pid)>=0 ? `<span class="fpo-tm">${frCrest(t, frTeamOf(t, pid), 'calc(30px*var(--z))')}${esc(frTeamName(t, frTeamOf(t, pid)))}</span>` : ''}
      <div class="fpo-plinth">${k}</div></div>`;
    body = `<div class="fpo">
      <div class="fpo-podium">${step(r, 2, medalHTML('silver','2',44), 'Runner-up')}${step(c, 1, `<span class="fpo-cup">${ICON.cup}</span>`, 'Champion')}${step(th, 3, medalHTML('bronze','3',44), '3rd place')}</div>
      <div class="fpo-facts">
        <div><span>Players</span><b>${t.friendly.size*2}</b></div>
        <div><span>Goals</span><b>${s.goals[0]}–${s.goals[1]}</b></div>
        <div><span>Format</span><b>${t.friendly.size}v${t.friendly.size}</b></div>
      </div>
      <div class="fpo-teams">${[0,1].map(i=>`<span>${frCrest(t, i, 'calc(40px*var(--z))')}${esc(frTeamName(t, i))}</span>`).join('<i>vs</i>')}</div>
    </div>`;
  }
  EXPORT_CTX.zMax = 1.3;
  const page = fbSheet(t, vs ? 'Final result' : 'Final standings', `${frKindLabel(t)}${t.completedAt ? ` · ${fmtDate(t.completedAt)}` : ''}`, body, 1, 1);
  return renderSheets([page], FB.w, `${slug(t.name)}_result`);
}

/* =========================
   TOURNAMENT DETAIL
   ========================= */
function getT(tid){ const all = DB.get('tournaments'); return {all, t: all.find(x=>x.id===tid)} }

function availableTabs(t){
  if(isFriendly(t)){
    const tabs = [['tab-overview','Overview'],['tab-rules','Rules'],['tab-teams','Teams'], frMode(t)==='vs' ? ['tab-ties','Ties'] : ['tab-knockout','Knockout']];
    if(t.knockoutDrawn) tabs.push(['tab-stats','Stats']);
    return tabs;
  }
  const hasStandings = t.format==='group_knockout' || t.format==='league';
  const hasKO = t.format==='group_knockout' || t.format==='single_elimination';
  const tabs = [['tab-overview','Overview']];
  if(isAdmin() && scoreTabAvailable(t)) tabs.push(['tab-scores','Enter scores']);
  tabs.push(['tab-rules','Rules'],['tab-registration',`Players (${(t.registrations||[]).length})`]);
  if(hasStandings) tabs.push(['tab-standings', t.format==='league'?'Table':'Standings'], ['tab-fixtures','Fixtures']);
  if(hasKO) tabs.push(['tab-knockout','Knockout']);
  if((t.fixtures||[]).length || t.knockoutDrawn) tabs.push(['tab-stats','Stats']);
  tabs.push(['tab-player','Player View']);
  return tabs;
}

function renderTournamentDetail(id){
  processDeadline(id);
  const t = STORE.tournaments.find(x=>x.id===id);
  const admin = tAdmin(t), lockedDone = isAdmin() && completedLocked(t);
  if(!t || (t.status==='draft' && !admin)){ currentView='tournaments'; rerender(); return }
  const tabs = availableTabs(t);
  if(!tabs.some(x=>x[0]===currentTab)) currentTab = 'tab-overview';
  setHeader('Tournaments', t.name, "navigate('tournaments')");

  document.getElementById('main').innerHTML = `
    <div class="toolbar t-toolbar">
      <div class="t-meta">
        ${tournamentLogo(t, 52)}
        ${statusBadge(t.status)}
        <span class="badge badge-format">${tFormat(t)}</span>
        ${t.status==='completed' ? `<span class="badge badge-lock ${completedLocked(t)?'':'open'}">${ic(completedLocked(t)?'lock':'lock-open',13)}${completedLocked(t)?'Locked':'Editing'}</span>` : ''}
        <span class="page-sub">${tDateInfo(t).label} ${tDateText(t)} · ${esc(tFormat(t))}</span>
      </div>
      ${admin ? `<div class="toolbar-actions t-actions" data-n="${[(t.groupsDrawn || t.knockoutDrawn) && t.status!=='completed' && !isFriendly(t), !isFriendly(t), true, isFriendly(t) && frMode(t)==='ko' && t.knockoutDrawn && t.status==='active'].filter(Boolean).length}">
        ${t.status==='active' ? `<button type="button" class="btn btn-primary" onclick="openCompleteTournamentModal('${t.id}')">Complete ${isFriendly(t)?'friendly':'tournament'}</button>`:''}
        ${(t.groupsDrawn || t.knockoutDrawn) && t.status!=='completed' && !isFriendly(t) ? `<button type="button" class="btn btn-secondary" onclick="openMessagePlayersModal('${t.id}')">${TG_SVG} Message players</button>` : ''}
        ${!isFriendly(t) ? `<button type="button" class="btn btn-secondary" onclick="openScheduleModal('${t.id}')">${t.format==='group_knockout' ? 'Groups &amp; deadlines' : 'Deadlines'}</button>` : ''}
        <button type="button" class="btn btn-secondary" onclick="editTournament('${t.id}')">Edit settings</button>
        ${isFriendly(t) && frMode(t)==='ko' && t.knockoutDrawn && t.status==='active' ? `<button type="button" class="btn btn-secondary" onclick="friendlyKoToVs('${t.id}')">Switch to Team vs Team</button>` : ''}
        <button type="button" class="btn btn-danger t-del" onclick="deleteTournament('${t.id}')" aria-label="Delete tournament" title="Delete tournament">${PC_DEL}<span>Delete</span></button>
      </div>` : ''}
    </div>

    ${admin && (t.status==='open' || t.status==='draft') ? `
      <div class="start-banner">
        <div class="start-banner-info"><div class="start-banner-title">Ready to start?</div><div class="start-banner-desc">${nextStepText(t)}</div></div>
        <button type="button" class="btn btn-success" onclick="${isFriendly(t) ? `startTournament('${t.id}')` : `openStartModal('${t.id}')`}">Start ${isFriendly(t)?'friendly':'tournament'}</button>
      </div>`:''}

    ${lockedDone ? `
      <div class="lock-bar">
        <span class="lock-bar-ic">${ic('lock',20)}</span>
        <div class="lock-bar-txt"><b>This tournament is completed and locked</b><span>Results, players and settings can't be changed by accident. Unlocking asks you to confirm twice.</span></div>
        <button type="button" class="btn btn-secondary" onclick="unlockCompleted('${t.id}')">${ic('lock-open',16)} Unlock to edit</button>
      </div>` : ''}
    ${isAdmin() && t.status==='completed' && !completedLocked(t) ? `
      <div class="lock-bar open">
        <span class="lock-bar-ic">${ic('lock-open',20)}</span>
        <div class="lock-bar-txt"><b>Editing is unlocked</b><span>Changes save for everyone. It locks again when you leave this tournament.</span></div>
        <button type="button" class="btn btn-secondary" onclick="relockCompleted('${t.id}')">${ic('lock',16)} Lock now</button>
      </div>` : ''}
    ${!admin ? `<div class="t-help no-export"><span>${ic('message-circle',18)}Need help with this tournament?</span>${contactAdminBtn('btn-sm t-help-btn','Contact admin')}</div>` : ''}
    ${regBannerHTML(t)}
    ${t.status==='completed' && frMode(t)==='vs' ? `
      <div class="start-banner done">
        <div class="trophy-disc">${ICON.cup}</div>
        <div class="start-banner-info"><div class="countdown-label" style="color:var(--gold-ink)">Final score</div><div class="start-banner-title fr-final-title">${esc(frTeamName(t,0))} ${frScore(t).ties[0]}–${frScore(t).ties[1]} ${esc(frTeamName(t,1))}</div><div class="start-banner-desc">Completed ${fmtDate(t.completedAt)}</div></div>
      </div>`:''}
    ${t.status==='completed' && t.champion ? `
      <div class="start-banner done">
        <span class="champ-pic big">${renderAvatar(STORE.players.find(p=>p.id===t.champion) || {name:playerName(t.champion)}, 72)}<i class="champ-pic-cup">${ic('trophy',14)}</i></span>
        <div class="start-banner-info"><div class="countdown-label" style="color:var(--gold-ink)">Champion${isFriendly(t) && frTeamOf(t, t.champion)>=0 ? ` · ${esc(frTeamName(t, frTeamOf(t, t.champion)))}` : ''}</div><div class="start-banner-title" style="font-size:32px">${esc(playerName(t.champion))}</div><div class="start-banner-desc">Completed ${fmtDate(t.completedAt)}${t.runnerUp?` · Runner-up ${esc(playerName(t.runnerUp))}`:''}${t.thirdPlace?` · Third ${esc(playerName(t.thirdPlace))}`:''}</div></div>
      </div>`:''}

    <div class="tabs-wrap tabs-sticky">
      <div class="tabs" id="detailTabs" role="tablist" aria-label="Tournament sections">
        ${tabs.map(([tid,label])=>`<button type="button" class="tab ${tid===currentTab?'active':''}" role="tab" aria-selected="${tid===currentTab}" data-tab="${tid}" onclick="switchTab('${tid}')">${label}</button>`).join('')}
      </div>
    </div>

    ${tabs.map(([tid])=> tid===currentTab
      ? `<div id="${tid}" class="tab-panel">${renderTabPanel(t, tid)}</div>`
      : `<div id="${tid}" class="tab-panel hidden" data-lazy="1"></div>`).join('')}`;
  requestAnimationFrame(()=>revealActiveTab(false));
}

/* Keep the selected tab visible in the scrolling tab bar, without moving the page. */
function revealActiveTab(smooth){
  const box = document.getElementById('detailTabs'), act = box && box.querySelector('.tab.active');
  if(!act) return;
  const b = box.getBoundingClientRect(), a = act.getBoundingClientRect();
  let d = 0;
  if(a.left < b.left + 8) d = a.left - b.left - 8;
  else if(a.right > b.right - 28) d = a.right - b.right + 28;
  if(d) box.scrollBy({left:d, behavior: smooth ? 'smooth' : 'auto'});
}

/* Only the open tab is built; the others are built when first opened. */
function renderTabPanel(t, tabId){
  const admin = tAdmin(t), canEditScores = t.status==='active' || t.status==='completed';
  if(tabId==='tab-overview') return tournamentIntro(t) + (isFriendly(t) ? friendlyOverview(t) : renderTournamentOverview(t));
  if(tabId==='tab-teams') return renderTeamsTab(t, admin);
  if(tabId==='tab-ties') return renderTiesTab(t, admin);
  if(tabId==='tab-rules') return renderRulesTab(t, admin);
  if(tabId==='tab-registration') return renderRegistrationTab(t, admin);
  if(tabId==='tab-standings') return renderStandingsTab(t, admin, canEditScores);
  if(tabId==='tab-fixtures') return renderAllFixturesTab(t, admin, canEditScores);
  if(tabId==='tab-scores') return admin ? renderScoresTab(t) : '';
  if(tabId==='tab-knockout') return renderKnockoutTab(t, admin, canEditScores);
  if(tabId==='tab-player') return renderPlayerViewTab(t);
  if(tabId==='tab-stats') return renderStatsTab(t);
  return '';
}

/* Description, group-stage deadline and prizes, shown at the top of the Overview tab. */
/* Group-stage deadline rules (the same wording the Telegram bot sends). */
function reportCutoffText(t){
  const d = String(t.groupDeadline||''); if(!d) return '';
  const day = d.slice(0,10), hm = d.slice(11,16);
  return hm && hm > '23:30' ? `before 23:30 on ${fmtDate(day)}` : 'before the deadline';
}
function deadlineRulesHTML(t){
  return `<li>Any match not played by the deadline is counted as <b>0–0 with no points</b> for either player.</li>
    <li>If your opponent doesn't play your match, inform an admin <b>${esc(reportCutoffText(t))}</b>. Reports after that won't be accepted.</li>
    <li>A player who avoids a match on purpose gets a <b>3–0 loss</b>: the win goes to their opponent.</li>`;
}
/* ---- Live countdowns: every deadline shows days, hours, minutes and seconds left, ticking each second ---- */
function cdParts(ms){
  const left = Math.max(0, ms - Date.now());
  return {done: left<=0, d:Math.floor(left/864e5), h:Math.floor(left%864e5/36e5), m:Math.floor(left%36e5/6e4), s:Math.floor(left%6e4/1e3)};
}
const p2 = n => String(n).padStart(2,'0');
/* Big version: four boxes. */
function cdHTML(raw){
  const ms = deadlineMsOf(raw); if(!Number.isFinite(ms)) return '';
  return `<div class="cd no-export" data-cd="${ms}" role="timer" aria-live="off">${cdBoxes(ms)}</div>`;
}
function cdBoxes(ms){
  const c = cdParts(ms);
  if(c.done) return `<span class="cd-done">${ic('circle-check',16)}Deadline passed</span>`;
  return [[c.d,'Days'],[p2(c.h),'Hours'],[p2(c.m),'Min'],[p2(c.s),'Sec']].map(([v,l])=>`<span class="cd-u"><b>${v}</b><small>${l}</small></span>`).join('<i class="cd-sep">:</i>');
}
/* Small version for lines and chips: "2d 04:13:22 left". */
function cdInline(raw){
  const ms = deadlineMsOf(raw); if(!Number.isFinite(ms)) return '';
  return `<span class="cd-in no-export" data-cdi="${ms}">${cdText(ms)}</span>`;
}
/* Countdown for the dashboard: big numbers with small unit letters, updated every second. */
function cdBig(raw, over='Deadline passed'){
  const ms = deadlineMsOf(raw); if(!Number.isFinite(ms)) return '';
  return `<span class="hcd no-export" role="timer" data-cdb="${ms}" data-over="${esc(over)}">${cdBigText(ms, over)}</span>`;
}
/* Four equal boxes: days, hours, minutes, seconds. */
function cdBigText(ms, over='Deadline passed'){
  const c = cdParts(ms);
  if(c.done) return `<span class="hcd-over">${esc(over)}</span>`;
  return [[c.d,'days'],[p2(c.h),'hrs'],[p2(c.m),'min'],[p2(c.s),'sec']].map(([n,l])=>`<span class="hcd-u"><b>${n}</b><i>${l}</i></span>`).join('');
}
function cdText(ms){ const c = cdParts(ms); return c.done ? 'passed' : `${c.d ? c.d+'d ' : ''}${p2(c.h)}:${p2(c.m)}:${p2(c.s)} left` }
setInterval(()=>{
  document.querySelectorAll('[data-cd]').forEach(el=>{ const h = cdBoxes(+el.dataset.cd); if(el._h!==h){ el.innerHTML = h; el._h = h } });
  document.querySelectorAll('[data-cdi]').forEach(el=>{ el.textContent = cdText(+el.dataset.cdi) });
  document.querySelectorAll('[data-cdb]').forEach(el=>{ const h = cdBigText(+el.dataset.cdb, el.dataset.over); if(el._h!==h){ el.innerHTML = h; el._h = h } });
}, 1000);

/* Deadline card: when, how long is left, and the three rules as short lines. */
function deadlineLeftText(ms){
  const left = ms - Date.now();
  if(!Number.isFinite(left)) return '';
  if(left <= 0) return 'Deadline passed';
  const d = Math.floor(left/864e5), h = Math.floor(left%864e5/36e5), m = Math.floor(left%36e5/6e4);
  return d>0 ? `${d} day${d>1?'s':''}${h?` ${h}h`:''} left` : h>0 ? `${h}h ${m}m left` : `${m} min left`;
}
function deadlineCardHTML(t){
  const raw = String(t.groupDeadline||''), ms = deadlineMsOf(raw);
  const day = raw.slice(0,10), hm = raw.slice(11,16);
  const urgent = Number.isFinite(ms) && ms - Date.now() < 2*864e5;
  const wd = (()=>{ try{ return new Date(day+'T12:00').toLocaleDateString('en-GB',{weekday:'long'}) }catch{ return '' } })();
  return `<section class="dl2 ${urgent?'urgent':''}" aria-label="${t.format==='league'?'League':'Group stage'} deadline">
    <div class="dl2-head">
      <span class="dl2-ic">${ic('calendar-clock',24)}</span>
      <div class="dl2-when">
        <small>${t.format==='league'?'League':'Group stage'} deadline</small>
        <b>${esc(fmtDate(day))}</b>
        <span>${esc(wd)}${hm?` · ${esc(hm)}`:''}</span>
      </div>
    </div>
    <div class="dl2-cd">${cdHTML(raw)}</div>
    <ol class="dl2-rules">
      <li><span class="dl2-ri draw">0–0</span><div><b>Not played in time</b><span>Counted as 0–0. No points for either player.</span></div></li>
      <li><span class="dl2-ri report">${ic('megaphone',18)}</span><div><b>Opponent didn't play?</b><span>Tell an admin <b>${esc(reportCutoffText(t))}</b>. Later reports aren't accepted.</span></div></li>
      <li><span class="dl2-ri loss">3–0</span><div><b>Avoided a match on purpose</b><span>3–0 loss. The win goes to the opponent.</span></div></li>
    </ol>
  </section>`;
}
setInterval(()=>document.querySelectorAll('[data-dl-left]').forEach(el=>{ const sp = el.querySelector('span'); if(sp) sp.textContent = deadlineLeftText(deadlineMsOf(el.dataset.dlLeft)) }), 30000);
function tournamentIntro(t){
  const hasStandings = t.format==='group_knockout' || t.format==='league';
  const isDeadlinePassed = t.groupDeadline && deadlineMsOf(t.groupDeadline) < Date.now();
  // Once the deadline has passed the notice is no longer useful, so it is only shown before it.
  const showDeadline = t.groupDeadline && hasStandings && t.status!=='completed' && !isDeadlinePassed;
  const prize = (cls, n, label, value, winner) => `
    <div class="prize-card ${cls}">${prizeIconHTML(cls, n)}<div style="min-width:0"><div class="prize-label">${label}</div><div class="prize-value">${esc(value||'—')}</div>${winner?`<div class="prize-winner">${esc(playerName(winner))}</div>`:''}</div></div>`;
  return `
    ${t.description?`<div class="card"><div class="text-sm" style="white-space:pre-wrap;color:var(--text-2)">${esc(t.description)}</div></div>`:''}
    ${showDeadline ? deadlineCardHTML(t) : ''}
    ${(t.prize?.champion || t.prize?.runnerUp || t.prize?.thirdPlace)?`
      <div class="grid grid-3 prize-grid">
        ${prize('gold','1','Champion',t.prize.champion,t.champion)}
        ${prize('silver','2','Runner-up',t.prize.runnerUp,t.runnerUp)}
        ${prize('bronze','3','Third place',t.prize.thirdPlace,t.thirdPlace)}
      </div>
      ${isAdmin() && isUnlocked() ? `<div class="prize-edit-row"><button type="button" class="btn btn-ghost btn-sm" onclick="openPrizeIconsModal()">${ICON.image} Change prize icons</button></div>` : ''}`:''}`;
}

/* =========================
   PRIZE ICONS (community-wide): a number, an emoji or a small picture for champion, runner-up and third place.
   ========================= */
const PRIZE_SLOTS = [['gold','1','Champion'],['silver','2','Runner-up'],['bronze','3','Third place']];
/* Prize icons are a number, an icon from the app's set (stored as "i:<name>"), a short text or a picture.
   Emoji saved before icons existed are shown as the matching icon. */
const PRIZE_PRESETS = {gold:['1','i:trophy','i:medal','i:crown','i:coins','i:star'], silver:['2','i:medal','i:award','i:coins','i:star','i:gift'], bronze:['3','i:medal','i:award','i:coins','i:star','i:gift']};
const EMOJI_ICON = {'🏆':'trophy','🥇':'medal','🥈':'medal','🥉':'medal','🏅':'medal','👑':'crown','💰':'coins','⭐':'star','🌟':'star','🎁':'gift','💎':'gem','🎖️':'award','🎖':'award'};
const hasEmoji = v => /\p{Extended_Pictographic}/u.test(String(v||''));
function prizeIcon(cls){
  let v = STORE.settings?.prizeIcons?.[cls];
  if(typeof v!=='string' || !v.trim()) return '';
  v = v.trim();
  if(EMOJI_ICON[v]) return 'i:'+EMOJI_ICON[v];
  if(hasEmoji(v)){ const k = Object.keys(EMOJI_ICON).find(e=>v.includes(e)); return k ? 'i:'+EMOJI_ICON[k] : '' }
  return v;
}
function prizeFace(v, n){ return /^i:[a-z0-9-]+$/.test(v||'') ? ic(v.slice(2), 22) : esc(v || n) }
function prizeIconHTML(cls, n){
  const v = prizeIcon(cls);
  if(v && isImgSrc(v)) return `<div class="prize-medal has-img"><img src="${esc(v)}"${imgAttrs(v)} alt=""></div>`;
  return `<div class="prize-medal${v && v!==n && !/^\d$/.test(v) && !v.startsWith('i:') ? ' is-text' : ''}">${prizeFace(v, n)}</div>`;
}
let PRIZE_DRAFT = {};
function openPrizeIconsModal(){
  if(!isAdmin()){ toast('Admin access required', true); return }
  PRIZE_DRAFT = {};
  PRIZE_SLOTS.forEach(([cls, n])=>{ PRIZE_DRAFT[cls] = prizeIcon(cls) || n });
  openModal(`
    <div class="modal-head"><div class="modal-title">Prize icons</div><button type="button" class="btn btn-ghost btn-icon" onclick="closeModal()" aria-label="Close">${ICON_X}</button></div>
    <div class="modal-body" style="display:flex;flex-direction:column;gap:18px">
      <div class="page-sub">Shown on the prize cards of every tournament. Pick a number or an icon, type a short text, or upload a small picture (a square PNG with a clear background works best).</div>
      <div id="prizeIconRows">${prizeIconRows()}</div>
    </div>
    <div class="modal-foot">
      <button type="button" class="btn btn-secondary" onclick="resetPrizeIcons()">Use numbers</button>
      <button type="button" class="btn btn-primary" onclick="savePrizeIcons()">Save icons</button>
    </div>`);
}
function prizeIconRows(){
  return PRIZE_SLOTS.map(([cls, n, label])=>{
    const v = PRIZE_DRAFT[cls], img = isImgSrc(v);
    return `<fieldset class="prize-icon-edit ${cls}">
      <legend>${label}</legend>
      <div class="pie-main">
        <span class="prize-card ${cls}" style="padding:0;border:0;box-shadow:none;background:none">${img ? `<div class="prize-medal has-img"><img src="${esc(v)}" alt=""></div>` : `<div class="prize-medal${/^\d$/.test(v)||String(v).startsWith('i:')?'':' is-text'}">${prizeFace(v)}</div>`}</span>
        <div class="pie-presets" role="group" aria-label="${label} icon">
          ${PRIZE_PRESETS[cls].map(x=>`<button type="button" class="pie-chip ${x===v?'active':''}" aria-pressed="${x===v}" onclick="setPrizeIcon('${cls}','${x}')" aria-label="${x.startsWith('i:') ? x.slice(2) : 'Number '+x}">${prizeFace(x)}</button>`).join('')}
        </div>
      </div>
      <div class="pie-own">
        <input class="form-input" maxlength="4" placeholder="Own text, e.g. 1st" aria-label="${label} icon text" value="${img || PRIZE_PRESETS[cls].includes(v) ? '' : esc(v)}" oninput="this.value=this.value.replace(/\p{Extended_Pictographic}|\uFE0F/gu,''); if(this.value.trim()) setPrizeIcon('${cls}', this.value.trim(), true)">
        <label class="btn btn-secondary btn-sm pie-upload">${ICON.image} ${img ? 'Replace picture' : 'Upload picture'}<input type="file" accept="image/*" hidden onchange="onPrizeIconFile('${cls}', this)"></label>
      </div>
    </fieldset>`;
  }).join('');
}
function setPrizeIcon(cls, v, typing){
  PRIZE_DRAFT[cls] = v;
  if(typing){
    document.querySelectorAll(`.prize-icon-edit.${cls} .pie-chip`).forEach(b=>{ b.classList.toggle('active', b.textContent===v); b.setAttribute('aria-pressed', b.textContent===v) });
    const m = document.querySelector(`.prize-icon-edit.${cls} .prize-medal`); if(m){ m.className = 'prize-medal' + (/^\d$/.test(v)||v.startsWith('i:')?'':' is-text'); m.innerHTML = prizeFace(v) }
    return;
  }
  document.getElementById('prizeIconRows').innerHTML = prizeIconRows();
}
async function onPrizeIconFile(cls, input){
  const file = input.files[0]; input.value = '';
  if(!file) return;
  try{
    const res = await readImageFile(file, 192);
    PRIZE_DRAFT[cls] = res.src;
    document.getElementById('prizeIconRows').innerHTML = prizeIconRows();
  }catch(e){ toast('That file is not a picture we can read. Try a PNG or JPG.', true) }
}
function resetPrizeIcons(){ PRIZE_SLOTS.forEach(([cls, n])=>{ PRIZE_DRAFT[cls] = n }); document.getElementById('prizeIconRows').innerHTML = prizeIconRows() }
async function savePrizeIcons(){
  const out = {};
  PRIZE_SLOTS.forEach(([cls, n])=>{ const v = String(PRIZE_DRAFT[cls]||'').trim(); if(v && v!==n) out[cls] = v });
  const btn = document.querySelector('.modal-foot .btn-primary'); if(btn){ btn.disabled = true; btn.textContent = 'Saving…' }
  for(const cls of Object.keys(out)){
    if(isDataImg(out[cls]) && AUTH.sb && navigator.onLine!==false){
      try{ out[cls] = await uploadDataUrl(out[cls], 'brand') }catch(e){ console.warn('prize icon upload later', e) }
    }
  }
  saveSettings({prizeIcons: out});
  if(Object.values(out).some(isDataImg)) scheduleOffload(1500);
  closeModal(); rerender();
  toast('Prize icons updated');
}

function nextStepText(t){
  const n = (t.registrations||[]).length;
  if(isFriendly(t)) return `${frTeamName(t,0)} vs ${frTeamName(t,1)}, ${t.friendly.size} players each. Starting makes the random draw${frMode(t)==='ko' ? ' (first-round ties are always between the two teams)' : ''}.`;
  if(n<2) return 'Add at least 2 players on the Players tab first.';
  if(t.format==='group_knockout') return `${n} players registered. Starting draws the groups and creates every fixture.`;
  if(t.format==='league') return `${n} players registered. Starting creates the full league schedule.`;
  return `${n} players registered. Starting draws the knockout bracket.`;
}

function switchTab(tabId){
  // Standings and Fixtures always open on "All"; a group picked inside the tab stays until you leave it.
  if(tabId!==currentTab && tabId==='tab-knockout'){ koRoundPick = {}; koScrolled = false }
  if(tabId!==currentTab && (tabId==='tab-standings' || tabId==='tab-fixtures') && selectedGroup && selectedGroup!=='*'){
    selectedGroup = '*';
    ['tab-standings','tab-fixtures'].forEach(id=>{ const el = document.getElementById(id); if(el){ el.innerHTML = ''; el.dataset.lazy = '1' } });
  }
  const tabOrder = [...document.querySelectorAll('#detailTabs .tab')].map(x=>x.dataset.tab);
  const tabDir = tabOrder.indexOf(tabId) < tabOrder.indexOf(currentTab) ? 'from-l' : 'from-r';
  if(tabId==='tab-scores'){ const el = document.getElementById(tabId); if(el){ el.innerHTML = ''; el.dataset.lazy = '1' } }
  currentTab = tabId;
  document.querySelectorAll('#detailTabs .tab').forEach(x=>{ const on = x.dataset.tab===tabId; x.classList.toggle('active', on); x.setAttribute('aria-selected', on) });
  const lazy = document.getElementById(tabId);
  if(lazy && lazy.dataset.lazy){ const t = STORE.tournaments.find(x=>x.id===currentTournamentId); if(t) lazy.innerHTML = renderTabPanel(t, tabId); delete lazy.dataset.lazy }
  document.querySelectorAll('#main > .tab-panel').forEach(d=>d.classList.toggle('hidden', d.id!==tabId));
  revealActiveTab(true);
  const bar = document.querySelector('.tabs-sticky'), panelEl = document.getElementById(tabId);
  if(bar && panelEl){
    const stick = parseFloat(getComputedStyle(bar).top) || 0;
    const target = panelEl.getBoundingClientRect().top + window.scrollY - stick - bar.offsetHeight - 10;
    if(window.scrollY > target) window.scrollTo({top:Math.max(0, target)});
  }
  renderChrome();
  const panel = document.getElementById(tabId);
  if(panel){ panel.classList.remove('tab-enter','from-l','from-r'); void panel.offsetWidth; panel.classList.add('tab-enter', tabDir); setTimeout(()=>panel.classList.remove('tab-enter','from-l','from-r'), 700) }
}

function drawTournament(t){
  const regs = t.registrations || [];
  if(isFriendly(t)){ drawFriendly(t); t.champion = t.runnerUp = t.thirdPlace = t.fourthPlace = null; return }
  if(t.format==='group_knockout'){
    const dist = distributePlayersToGroups(regs.length, t.groups||1);
    const shuffled = shuffle(regs);
    let idx = 0;
    t.groupData = dist.map((size,i)=>{ const g = {name:String.fromCharCode(65+i), players: shuffled.slice(idx, idx+size).map(r=>({playerId:r.playerId}))}; idx += size; return g });
    t.fixtures = buildFixtures(t);
    t.groupsDrawn = true;
    t.knockoutBracket = null; t.knockoutDrawn = false;
  } else if(t.format==='league'){
    t.groupData = [{name:'League', players: shuffle(regs).map(r=>({playerId:r.playerId}))}];
    t.fixtures = buildFixtures(t);
    t.groupsDrawn = true;
  } else {
    t.knockoutBracket = buildBracket(shuffle(regs).map(r=>({playerId:r.playerId, tag:''})));
    ensureThirdMatch(t);
    t.knockoutDrawn = true;
  }
  t.deadlineProcessed = false;
  t.champion = t.runnerUp = t.thirdPlace = t.fourthPlace = null;
}

/* ---- Starting: the settings that depend on how many players registered ---- */
function suggestGroups(n){
  // Groups of about 4, with a group count that makes a clean knockout bracket.
  if(n < 6) return {groups:1, qualify:Math.max(2, Math.min(4, 2**Math.floor(Math.log2(Math.max(2, n/2)))))};
  let best = null;
  for(const g of [2,4,8,16]){ const size = n/g; if(size < 3) break; const score = Math.abs(size-4.5); if(!best || score < best.score) best = {groups:g, score} }
  return {groups:best ? best.groups : 2, qualify:2};
}
/* Groups & deadlines. At Start (after registration closes): groups, qualifiers, start time and every deadline,
   then Start. Later: the same window to change deadlines (groups lock once they are drawn). */
function openStartModal(tid){ openScheduleModal(tid, true) }
function openScheduleModal(tid, starting){
  if(completedLocked(STORE.tournaments.find(x=>x.id===tid))){ unlockCompleted(tid, ()=>{ rerender(); setTimeout(()=>openScheduleModal(tid, starting), 260) }); return }
  if(!isAdmin()){ toast('Admin access required', true); return }
  const t = STORE.tournaments.find(x=>x.id===tid); if(!t) return;
  const n = (t.registrations||[]).length;
  if(starting && n < 2){ toast('At least 2 players need to be registered before starting', true); currentTab='tab-registration'; rerender(); return }
  const sg = suggestGroups(n), g0 = t.groups && t.groupsSetAtStart ? t.groups : sg.groups, q0 = t.qualifyPerGroup && t.groupsSetAtStart ? t.qualifyPerGroup : sg.qualify;
  const gk = t.format==='group_knockout', league = t.format==='league', ko = t.format!=='league' && !isFriendly(t);
  const groupsLocked = !starting && t.groupsDrawn;
  const now = new Date(), startDef = t.startDateTime || (starting ? localDT(new Date(now.getTime() - now.getSeconds()*1000)).slice(0,16) : '');
  const regNote = regOpen(t) ? (starting ? 'Registration is open · starting closes it' : 'Registration is open') : 'Registration closed';
  openModal(`
    <div class="modal-head"><div class="modal-title">${starting ? 'Start tournament' : gk ? 'Groups &amp; deadlines' : 'Deadlines'}</div><button class="btn btn-ghost btn-icon" onclick="closeModal()" aria-label="Close">${ICON_X}</button></div>
    <div class="modal-body sch">
      <div class="sch-top">
        <div class="sch-name">${esc(t.name)}</div>
        <div class="sch-meta"><span><b>${n}</b> players</span><span>${regNote}</span><button type="button" class="btn-link" onclick="closeModal();currentTab='tab-registration';rerender()">View players</button></div>
      </div>
      ${gk ? `<section class="sch-sec">
        <h3 class="sch-h">Groups</h3>
        <div class="sch-steps">
          ${stepperHTML('st_groups', 'Number of groups', g0, 1, 16, groupsLocked, tid)}
          ${stepperHTML('st_qualify', 'Qualify from each', q0, 1, 8, groupsLocked, tid)}
        </div>
        ${groupsLocked ? '<p class="sch-note">Groups are already drawn. Use Redraw on the Players tab to change them.</p>' : '<div class="sch-facts" id="startPreview" aria-live="polite"></div>'}
      </section>` : ''}
      <section class="sch-sec">
        <h3 class="sch-h">Schedule</h3>
        <div class="sch-tl" id="sch_tl">
          ${tlRowHTML('st_start', 'Start', 'When the first matches can be played', startDef, '20:00')}
          ${gk || league ? tlRowHTML('st_dl', league ? 'League deadline' : 'Group stage deadline', 'Unplayed matches become 0–0 after this', t.groupDeadline||'', '23:59') : ''}
          ${ko ? `<div id="st_rounds" class="sch-rounds"></div>` : ''}
        </div>
        <p class="sch-note">${starting ? 'Every deadline is needed to start. ' : 'Changes save as you go. '}${starting ? (gk ? 'Starting draws the groups, creates the fixtures and notifies the players.' : league ? 'Starting creates the fixtures and notifies the players.' : 'Starting draws the bracket and notifies the players.') : 'The rules update with these dates.'}</p>
      </section>
    </div>
    <div class="modal-foot">${starting ? `<button type="button" class="btn btn-secondary" onclick="closeModal()">Cancel</button><button type="button" class="btn btn-success" onclick="confirmStart('${tid}')">Start tournament</button>` : autoFootHTML()}</div>`);
  updateStartPreview(tid);
  const m = document.querySelector('#modal .modal');
  m.addEventListener('change', markTimeline); m.addEventListener('input', markTimeline); markTimeline();
  if(!starting) autoSave(()=>saveSchedule(tid, true), 'change');
}
function stepperHTML(id, label, value, min, max, disabled, tid){
  return `<div class="stepper-field"><label for="${id}">${label}</label>
    <div class="stepper${disabled?' is-disabled':''}">
      <button type="button" onclick="stepNum('${id}',-1)" aria-label="Fewer" ${disabled?'disabled':''}>−</button>
      <input type="number" inputmode="numeric" id="${id}" value="${value}" min="${min}" max="${max}" ${disabled?'disabled':''} oninput="updateStartPreview('${tid}')">
      <button type="button" onclick="stepNum('${id}',1)" aria-label="More" ${disabled?'disabled':''}>+</button>
    </div></div>`;
}
function stepNum(id, d){
  const el = document.getElementById(id); if(!el || el.disabled) return;
  const v = Math.min(+el.max||99, Math.max(+el.min||1, (parseInt(el.value)||0) + d));
  el.value = v; el.dispatchEvent(new Event('input', {bubbles:true})); el.dispatchEvent(new Event('change', {bubbles:true}));
}
/* One stop on the schedule: name, what it means, and its date and time. */
function tlRowHTML(id, title, hint, value, defTime, attrs=''){
  return `<div class="tl-row" data-tl="${id}"><span class="tl-dot" aria-hidden="true"></span>
    <div class="tl-body"><div class="tl-label"><label for="${id}_d">${title}</label>${hint ? `<small>${hint}</small>` : ''}</div>${dtField(id, value, defTime, attrs)}</div></div>`;
}
function markTimeline(){
  document.querySelectorAll('#sch_tl .tl-row').forEach(r=>{ const set = !!readDT(r.dataset.tl); r.classList.toggle('is-set', set); if(set) r.classList.remove('missing') });
}
/* Knockout rounds for the chosen groups and qualifiers, each with its own deadline. */
function scheduleRoundsHTML(t, g, q){
  const rounds = expectedKoRounds(t.format==='group_knockout' && g ? {...t, groups:g, qualifyPerGroup:q} : t);
  const dl = t.rules?.roundDeadlines || {};
  return rounds.map((x,i)=>tlRowHTML('rd_'+i, `${esc(x)}${x==='Final' && t.thirdPlaceMatch ? ' &amp; 3rd place' : ''}`, i===0 ? 'Deadline for every tie in this round' : '', dl[x]||'', '23:59', `data-round="${esc(x)}"`)).join('');
}
function updateStartPreview(tid){
  const t = STORE.tournaments.find(x=>x.id===tid); if(!t) return;
  const gi = document.getElementById('st_groups'), qi = document.getElementById('st_qualify');
  const g = gi ? Math.max(1, parseInt(gi.value)||1) : 0, q = qi ? Math.max(1, parseInt(qi.value)||1) : 0;
  const rd = document.getElementById('st_rounds');
  if(rd){
    const keep = {}; rd.querySelectorAll('[data-round]').forEach(el=>{ const v = readDT(el.id); if(v) keep[el.dataset.round] = v });
    rd.innerHTML = scheduleRoundsHTML({...t, rules:{...(t.rules||{}), roundDeadlines:{...(t.rules?.roundDeadlines||{}), ...keep}}}, g, q);
    markTimeline();
  }
  const el = document.getElementById('startPreview'); if(!el || !gi) return;
  const n = (t.registrations||[]).length;
  if(g > n){ el.innerHTML = `<p class="sch-warn">${ICON_WARN} More groups than players.</p>`; return }
  const dist = distributePlayersToGroups(n, g), totalQ = dist.reduce((s,x)=>s+Math.min(x,q),0), bracket = nextPow2(totalQ);
  const lo = Math.min(...dist), hi = Math.max(...dist), byes = bracket - totalQ;
  el.innerHTML = `<div><b>${lo===hi ? lo : `${lo}–${hi}`}</b><span>players per group</span></div>
    <div><b>${dist.reduce((s,x)=>s+x*(x-1)/2,0)}</b><span>group matches</span></div>
    <div><b>${totalQ}</b><span>qualify for ${roundLabel(bracket/2)==="Final" ? "the Final" : "the " + roundLabel(bracket/2)}</span></div>
    ${byes>0 ? `<p class="sch-warn">${byes} bye${byes>1?'s':''} for the top seeds.</p>` : ''}${dist.some(x=>x<q) ? `<p class="sch-warn">${ICON_WARN} Some groups have fewer players than qualifiers.</p>` : ''}`;
}
/* Reads the Groups & deadlines window into the tournament. Returns false if something is wrong. */
function applySchedule(t){
  const n = (t.registrations||[]).length;
  const gi = document.getElementById('st_groups');
  if(t.format==='group_knockout' && gi && !gi.disabled){
    const g = Math.max(1, parseInt(gi.value)||1), q = Math.max(1, parseInt(document.getElementById('st_qualify').value)||1);
    if(g > n){ toast('More groups than players', true); return false }
    if(t.groupsDrawn && (t.groups!==g || t.qualifyPerGroup!==q)){ t.groupsDrawn = false; t.groupData = []; t.fixtures = [] }
    t.groups = g; t.qualifyPerGroup = q; t.groupsSetAtStart = true;
  }
  const st = readDT('st_start'); if(st){ t.startDateTime = st; t.date = st.slice(0,10) }
  if(document.getElementById('st_dl_d')){ const v = readDT('st_dl') || ''; if(v !== t.groupDeadline){ t.groupDeadline = v; t.deadlineProcessed = false } }
  const rows = document.querySelectorAll('#st_rounds [data-round]');
  if(rows.length){
    const r = {...(t.rules||{})}, dl = {...(r.roundDeadlines||{})};
    rows.forEach(el=>{ const v = readDT(el.id); if(v) dl[el.dataset.round] = v; else delete dl[el.dataset.round] });
    r.roundDeadlines = dl; r.updatedAt = new Date().toISOString(); t.rules = r;
  }
  return true;
}
function confirmStart(tid){
  const {all, t} = getT(tid);
  const missing = [];
  if(document.getElementById('st_dl_d') && !readDT('st_dl')) missing.push(t.format==='league' ? 'league' : 'group stage');
  document.querySelectorAll('#st_rounds [data-round]').forEach(el=>{ if(!readDT(el.id)) missing.push(el.dataset.round) });
  if(missing.length){
    document.querySelectorAll('#sch_tl .tl-row').forEach(r=>{ if(r.dataset.tl!=='st_start' && !readDT(r.dataset.tl)) r.classList.add('missing') });
    document.querySelector('#sch_tl .tl-row.missing')?.scrollIntoView({block:'center', behavior:'smooth'});
    toast(`Add every deadline before starting. Missing: ${missing.join(', ')}`, true); return }
  if(!applySchedule(t)) return;
  DB.set('tournaments', all);
  closeModal();
  startTournament(tid);
}
function saveSchedule(tid, auto){
  const {all, t} = getT(tid);
  if(!applySchedule(t)) return false;
  DB.set('tournaments', all);
  rerender();
  if(!auto){ closeModal(); toast('Saved') }
  return true;
}
function startTournament(tid){
  if(!isAdmin()){ toast('Admin access required', true); return }
  const {all, t} = getT(tid);
  if((t.registrations||[]).length < 2){ toast('Add at least 2 players before starting', true); currentTab='tab-registration'; rerender(); return }
  const alreadyDrawn = t.format==='single_elimination' || isFriendly(t) ? t.knockoutDrawn : t.groupsDrawn;
  if(!alreadyDrawn) drawTournament(t);
  t.status = 'active';
  t.startedAt = new Date().toISOString();
  DB.set('tournaments', all);
  currentTab = frMode(t)==='vs' ? 'tab-ties' : t.format==='single_elimination' ? 'tab-knockout' : 'tab-standings';
  rerender();
  toast(isFriendly(t) ? 'Friendly started · The draw is made' : 'Tournament started · Fixtures are ready');
}

async function redraw(tid){
  if(!isAdmin()) return;
  const t0 = STORE.tournaments.find(x=>x.id===tid);
  if((t0.registrations||[]).length < 2){ toast('Add at least 2 players first', true); return }
  const what = frMode(t0)==='vs' ? 'ties' : t0.format==='group_knockout' ? 'groups' : t0.format==='league' ? 'league schedule' : 'bracket';
  const ok = await confirmDialog(`Redraw ${what}`, `Redraw the ${what} with the current ${t0.registrations.length} players? Every score entered so far in this tournament will be cleared.`, 'Redraw');
  if(!ok) return;
  const {all, t} = getT(tid);
  drawTournament(t);
  if(t.status==='open' || t.status==='draft'){ t.status='active'; t.startedAt=new Date().toISOString() }
  DB.set('tournaments', all);
  rerender();
  toast('Draw complete');
}

async function deleteTournament(tid){
  if(completedLocked(STORE.tournaments.find(x=>x.id===tid))){ if(!(await unlockCompleted(tid, ()=>{}))) return; await new Promise(r=>setTimeout(r, 260)) }
  const t = STORE.tournaments.find(x=>x.id===tid);
  const ok = await confirmDialog('Delete tournament', `Delete "${t.name}" and all of its results? Player stats from it will be removed. This cannot be undone.`, 'Delete');
  if(!ok) return;
  DB.set('tournaments', DB.get('tournaments').filter(x=>x.id!==tid));
  navigate('tournaments');
  toast('Tournament deleted');
}

function renderTournamentOverview(t){
  const fx = t.fixtures||[];
  const played = fx.filter(f=>hasScore(f.score1)&&hasScore(f.score2)).length;
  const ko = (t.knockoutBracket||[]).flat().filter(m=>!m.isBye);
  const koDone = ko.filter(m=>m.winner).length;
  const tiles = [
    statTile('users','tint-blue','Participants', (t.registrations||[]).length, t.format==='group_knockout'? (t.groupsDrawn ? `${t.groups} groups · top ${t.qualifyPerGroup} qualify` : 'Groups are set at the start') :'players'),
    statTile('trophy','tint-gold','Format', `<span style="font-size:22px">${formatLabel(t.format)}</span>`, t.format==='league'?(t.leagueRounds===2?'Double round-robin':'Single round-robin'):koFmtLabel(t))
  ];
  if(t.format!=='single_elimination') tiles.push(statTile('check','tint-green', t.format==='league'?'League matches':'Group matches', `${played}/${fx.length}`, 'played'));
  if(t.format!=='league') tiles.push(statTile('clock','tint-orange','Knockout', t.knockoutDrawn?`${koDone}/${ko.length}`:'—', t.knockoutDrawn?'ties decided':'not drawn yet'));
  return `<div class="grid grid-4">${tiles.join('')}</div>`;
}

const sqCol = t => regEnabled(t) || (t.registrations||[]).some(r=>STORE.players.find(p=>p.id===r.playerId)?.squad?.url);
function renderRegistrationTab(t, admin){
  const regs = t.registrations||[];
  const drawn = t.format==='single_elimination' ? t.knockoutDrawn : t.groupsDrawn;
  const drawnIds = new Set(t.format==='single_elimination' ? (t.knockoutBracket?.[0]||[]).flatMap(m=>[m.team1,m.team2]) : (t.groupData||[]).flatMap(g=>g.players.map(p=>p.playerId)));
  const outOfSync = drawn && (regs.some(r=>!drawnIds.has(r.playerId)) || [...drawnIds].filter(Boolean).some(id=>!regs.some(r=>r.playerId===id)));
  return `
    <section class="card" style="display:flex;flex-direction:column;gap:14px">
      <div class="flex-between">
        <div><h2 class="card-title">Players <span class="tp-count">${regs.length}</span></h2><div class="page-sub">${t.status==='open' || t.status==='draft' ? (admin ? 'Choose who plays. Groups are drawn when the tournament starts.' : 'Everyone registered so far. Groups and fixtures appear once it starts.') : admin ? 'Choose who plays. Tap a name to see their matches.' : 'Tap a player to see their fixtures and results.'}</div></div>
        <div class="toolbar-actions">
          ${(t.registrations||[]).length ? `<button type="button" class="btn-icon-square" onclick="exportParticipantsSheet('${t.id}')" aria-label="Export players (image or PDF)" title="Export players (image or PDF)">${ICON_DL}</button>` : ''}
          ${admin && t.status!=='completed' ? `${drawn ? `<button type="button" class="btn btn-secondary" onclick="redraw('${t.id}')">Redraw</button>`:''}
          <button type="button" class="btn btn-primary" onclick="openCheckboxRegisterModal('${t.id}')">Manage players</button>` : ''}
        </div>
      </div>
      ${admin ? regAdminBarHTML(t) : ''}
      ${admin && outOfSync ? `<div class="locked-notice">The player list changed after the draw. Use Redraw to include the changes (this clears scores).</div>`:''}
      ${tPlayersGridHTML(t, admin)}
    </section>`;
}

/* Players of a tournament as tiles: group, record so far, and a tap opens their matches. */
function tPlayerRecord(t, pid){
  const r = {p:0, w:0, d:0, l:0, gf:0, ga:0};
  (t.fixtures||[]).forEach(f=>{ if(!realResult(f) || (f.team1!==pid && f.team2!==pid)) return; const me = f.team1===pid, a = me?f.score1:f.score2, b = me?f.score2:f.score1; r.p++; r.gf+=a; r.ga+=b; if(a>b) r.w++; else if(a<b) r.l++; else r.d++ });
  (t.knockoutBracket||[]).forEach(round=>round.forEach(m=>{ if(!m || m.isBye || !m.winner || (m.team1!==pid && m.team2!==pid)) return; r.p++; if(m.winner===pid) r.w++; else r.l++ }));
  return r;
}
function tPlayersGridHTML(t, admin){
  const regs = t.registrations||[]; if(!regs.length) return `<div class="empty" style="padding:28px 10px"><div class="empty-title" style="font-size:20px">No players yet</div><div class="text-sm">Players appear here once they register.</div></div>`;
  const groupOf = {}; (t.groupData||[]).forEach(g=>g.players.forEach(x=>{ groupOf[x.playerId] = g.name }));
  const list = regs.map(r=>({r, p:STORE.players.find(x=>x.id===r.playerId) || {name:'Unknown player'}, g:groupOf[r.playerId], rec:tPlayerRecord(t, r.playerId)}));
  const live = t.status!=='completed';
  const tile = x => { const pid = x.r.playerId, rec = x.rec, ff = hasForfeited(t, pid);
    const main = `<button type="button" class="tp-main" onclick="openTPlayer('${t.id}','${pid}')">
      ${renderAvatar(x.p, 44)}
      <span class="tp-m"><b>${esc(x.p.name)}</b><span class="tp-sub">${ff ? '<i class="ff">Forfeited</i>' : rec.p
        ? `<span class="tp-line"><span>P <b>${rec.p}</b></span><span class="W">W <b>${rec.w}</b></span><span>D <b>${rec.d}</b></span><span class="L">L <b>${rec.l}</b></span></span>`
        : `<span class="tp-none">${t.status==='open' || t.status==='draft' ? 'Registered' : 'No matches played yet'}</span>`}</span></span>
      <span class="tp-side">${rec.p ? `<b>${rec.w*3 + rec.d}</b><small>pts</small>` : `<span class="tp-go2">${ic('chevron-right',18)}</span>`}</span>
    </button>`;
    if(!admin) return `<div class="tp-tile${ff?' ff':''}">${main}</div>`;
    const phone = STORE.phones[pid];
    const canFf = live && t.groupsDrawn && t.status==='active' && (t.fixtures||[]).some(f=>isGroupFx(t, f) && (f.team1===pid || f.team2===pid));
    return `<div class="tp-tile admin${ff?' ff':''}">${main}
      <div class="tp-admin">
        <span class="tp-ph">${phone ? telegramLink(phone) : '<span class="text-muted">No phone</span>'}</span>
        ${sqCol(t) ? `<span class="tp-sq">${squadCellHTML(t, x.r)}</span>` : ''}
        ${x.r.self ? '<span class="tp-self">Self-registered</span>' : ''}
        ${live ? `<span class="tp-acts">${canFf ? (ff ? `<button type="button" class="btn btn-ghost btn-sm" onclick="undoForfeit('${t.id}','${pid}')">Undo forfeit</button>` : `<button type="button" class="btn btn-ghost btn-sm tp-ff" onclick="forfeitPlayer('${t.id}','${pid}')">Forfeit</button>`) : ''}<button type="button" class="btn btn-ghost btn-sm tp-rm" onclick="unregisterPlayer('${t.id}','${pid}')">Remove</button></span>` : ''}
      </div>
    </div>` };
  const byName = (a,b) => a.p.name.localeCompare(b.p.name);
  const groups = [...new Set(list.map(x=>x.g).filter(Boolean))].sort((a,b)=>String(a).localeCompare(String(b)));
  if(!groups.length) return `<div class="tp-grid">${list.sort(byName).map(tile).join('')}</div>`;
  const rest = list.filter(x=>!x.g);
  return groups.map(g=>{ const l = list.filter(x=>x.g===g).sort(byName);
    return `<section class="tp-group"><h3 class="tp-gh"><span class="tp-gl">${esc(String(g))}</span>Group ${esc(String(g))}<em>${l.length} players</em></h3><div class="tp-grid">${l.map(tile).join('')}</div></section>` }).join('')
    + (rest.length ? `<section class="tp-group"><h3 class="tp-gh">Not in a group<em>${rest.length}</em></h3><div class="tp-grid">${rest.sort(byName).map(tile).join('')}</div></section>` : '');
}
/* One player's fixtures and results in one tournament, in a sheet. */
function openTPlayer(tid, pid){
  const t = STORE.tournaments.find(x=>x.id===tid); if(!t) return;
  const p = STORE.players.find(x=>x.id===pid) || {name:playerName(pid)};
  const rows = [];
  (t.fixtures||[]).filter(f=>f.team1===pid || f.team2===pid).forEach(f=>{
    const me = f.team1===pid, opp = me ? f.team2 : f.team1, done = hasScore(f.score1) && hasScore(f.score2);
    const a = me?f.score1:f.score2, b = me?f.score2:f.score1;
    const res = !done ? '' : f.autoDraw ? 'NR' : f.forfeit ? (a>b?'W':'L') : a>b?'W':a<b?'L':'D';
    const where = t.format==='league' ? 'League' : f.group ? `Group ${f.group}` : '';
    const when = done && f.scoredAt ? whenText(f.scoredAt) : '';
    rows.push({ord:+f.matchday||0, at:String(f.scoredAt||''), stage: [where, done ? (when ? 'Updated '+when : '') : 'Not played yet'].filter(Boolean).join(' · '), opp, res, score: done && !f.autoDraw ? `${a}–${b}` : f.autoDraw ? 'No result' : ''});
  });
  (t.knockoutBracket||[]).forEach((round, ri)=>round.forEach(m=>{
    if(!m || m.isBye || (m.team1!==pid && m.team2!==pid)) return;
    const me = m.team1===pid, opp = me ? m.team2 : m.team1, r = m.winner ? koResult(t, m) : null, fmt = koFmt(t, m);
    if((fmt==='2leg' || fmt==='bo3') && m.team1 && m.team2){
      const word = fmt==='bo3' ? 'Game' : 'Leg', when = m.scoredAt ? 'Updated '+whenText(m.scoredAt) : '';
      koLegs(t, m).forEach((l, li)=>{ const done = hasScore(l[0]) && hasScore(l[1]), a = me ? l[0] : l[1], b = me ? l[1] : l[0];
        rows.push({ord:1000+ri+li/10, at:String(m.scoredAt||'')+'#'+li, stage:[`${m.round||'Knockout'} · ${word} ${li+1}`, done ? when : 'Not played yet'].filter(Boolean).join(' · '), opp, res: done ? (a>b?'W':a<b?'L':'D') : '', score: done ? `${a}–${b}` : ''}) });
      if(m.tb && hasScore(m.tb.a) && hasScore(m.tb.b)){ const a = me ? m.tb.a : m.tb.b, b = me ? m.tb.b : m.tb.a;
        rows.push({ord:1000+ri+.9, at:String(m.scoredAt||'')+'#9', stage:`${m.round||'Knockout'} · Tie-breaker`, opp, res: a>b?'W':a<b?'L':'D', score:`${a}–${b}`}) }
      return;
    }
    rows.push({ord:1000+ri, at:String(m.scoredAt||''), stage:[m.round || 'Knockout', m.winner ? (m.scoredAt ? 'Updated '+whenText(m.scoredAt) : '') : 'Not played yet'].filter(Boolean).join(' · '), opp, res: m.winner ? (m.winner===pid?'W':'L') : '', score: r && r.total ? `${me?r.total[0]:r.total[1]}–${me?r.total[1]:r.total[0]}${r.byPens?' (pens)':''}` : ''});
  }));
  rows.sort((x,y)=>x.ord-y.ord);
  const played = rows.filter(x=>x.res), next = rows.filter(x=>!x.res), rec = tPlayerRecord(t, pid);
  const word = {W:'Won', D:'Draw', L:'Lost', NR:'No result'};
  const row = x => `<li class="pf3-row ${x.res||'up'}">
      <span class="frm ${x.res||'up'}" title="${x.res ? word[x.res] : 'Not played yet'}">${x.res ? (x.res==='NR'?'–':x.res) : ic('clock',14)}</span>
      <span class="pf3-main"><b>vs ${esc(playerName(x.opp))}</b>${pf4Tags(x.stage)}</span>
      <span class="pf3-side"><b>${x.score ? esc(x.score) : '<span class="tp-tbp">To play</span>'}</b></span>
    </li>`;
  openModal(`
    <div class="modal-head"><div class="modal-title">${esc(p.name)}</div><button type="button" class="btn btn-ghost btn-icon" onclick="closeModal()" aria-label="Close">${ICON_X}</button></div>
    <div class="modal-body tps">
      <div class="tps-head">${renderAvatar(p, 56)}<div><b>${esc(t.name)}</b><span>${rec.p} played · ${rec.w} won · ${rec.d} drawn · ${rec.l} lost${rec.p && (rec.gf||rec.ga) ? ` · goals ${rec.gf}–${rec.ga}` : ''}</span></div></div>
      ${next.length ? `<div class="pf3-div"><span>Fixtures to play</span><span class="pf3-tally"><i class="up">${next.length}</i></span></div><ol class="pf3-list">${next.map(row).join('')}</ol>` : ''}
      <div class="pf3-div"><span>Results</span>${played.length ? `<span class="pf3-tally">${['W','D','L'].map(k=>[k, played.filter(x=>x.res===k).length]).filter(x=>x[1]).map(([k,n])=>`<i class="${k}">${n}${k}</i>`).join('')}</span>` : ''}</div>
      ${played.length ? `<ol class="pf3-list">${played.slice().sort((x,y)=>y.at.localeCompare(x.at) || y.ord-x.ord).map(row).join('')}</ol>` : `<p class="text-muted text-sm" style="margin:4px 0 0">No results yet.</p>`}
      ${p.id ? `<button type="button" class="btn btn-secondary" style="margin-top:14px;width:100%" onclick="closeModal();openPlayer('${p.id}')">Open full profile</button>` : ''}
    </div>`, 'md');
}

const PLAYERS_PER_PAGE = 15;
function exportParticipantsSheet(tid){
  if(!isAdmin()){ toast('Only organisers can export', true); return }
  const t = STORE.tournaments.find(x=>x.id===tid);
  const regs = t.registrations || [];
  if(!regs.length){ toast('No players registered yet', true); return }
  const groupOf = {}; (t.groupData||[]).forEach(g=>g.players.forEach(p=>{ groupOf[p.playerId] = g.name }));
  const showGroups = t.format==='group_knockout' && Object.keys(groupOf).length;
  const list = regs.map((r,i)=>({n:i+1, p: STORE.players.find(x=>x.id===r.playerId) || {name:'Unknown player'}, g: groupOf[r.playerId]}));
  const parts = chunk(list, PLAYERS_PER_PAGE);
  const pages = parts.map((part, i)=>{
    const body = `<div class="xs-players" style="grid-template-columns:repeat(${Math.max(1,Math.min(5,part.length))}, 170px)">${part.map(x=>`
      <div class="xs-player">
        <span class="xs-player-n">${x.n}</span>
        ${renderAvatar(x.p, 56)}
        <b>${esc(x.p.name)}</b>
        ${showGroups && x.g ? `<span class="xs-player-g">Group ${esc(x.g)}</span>` : ''}
      </div>`).join('')}</div>`;
    return sheetHeader(t, t.name, `Participants · ${regs.length} player${regs.length===1?'':'s'}${parts.length>1?` · Page ${i+1} of ${parts.length}`:''}`) + body + sheetFoot(i+1, parts.length);
  });
  return renderSheets(pages, 5*170 + 4*14 + 56 + 40, `${slug(t.name)}_players`);
}

function openCheckboxRegisterModal(tid){
  if(!isAdmin()){ toast('Admin access required', true); return }
  const t = STORE.tournaments.find(x=>x.id===tid);
  const stats = calculateAllStats();
  const registered = new Set((t.registrations||[]).map(r=>r.playerId));
  openModal(`
    <div class="modal-head"><div class="modal-title">Manage Participants</div><button class="btn btn-ghost btn-icon" onclick="closeModal()" aria-label="Close">${ICON_X}</button></div>
    <div class="modal-body">
      <div class="flex-between mb-16">
        <div class="text-sm text-muted">Tick the players who will take part.</div>
        <div class="flex gap-8">
          <button class="btn btn-ghost btn-sm" onclick="toggleAllChecks('playerCheckList', true)">Select All</button>
          <button class="btn btn-ghost btn-sm" onclick="toggleAllChecks('playerCheckList', false)">Clear</button>
        </div>
      </div>
      <div class="player-check-list" id="playerCheckList">
        ${STORE.players.map(p=>{ const c = registered.has(p.id); return `
          <label class="player-check-item ${c?'selected':''}">
            <input type="checkbox" value="${p.id}" ${c?'checked':''} onchange="toggleCheckItem(this,'playerCheckList')">
            ${renderAvatar(p, 34)}
            <div class="info"><div class="name">${esc(p.name)}</div><div class="meta">${stats[p.id].matches} matches · ${stats[p.id].winPct}% win</div></div>
          </label>`}).join('')}
        ${STORE.players.length===0?'<div class="empty"><div class="empty-title">No players yet</div><div class="text-sm">Add players from the Players page first.</div></div>':''}
      </div>
      <div class="config-helper mt-16" id="playerCheckList-summary"></div>
    </div>
    <div class="modal-foot">
      <button class="btn btn-secondary" onclick="closeModal()">Cancel</button>
      <button class="btn btn-primary" onclick="saveCheckboxRegistration('${tid}')">Save Selection</button>
    </div>`);
  updateSelectionSummary('playerCheckList');
}

function saveCheckboxRegistration(tid){
  const checked = Array.from(document.querySelectorAll('#playerCheckList input[type="checkbox"]:checked')).map(cb=>cb.value);
  const {all, t} = getT(tid);
  const prev = {}; (t.registrations||[]).forEach(r=>{ prev[r.playerId] = r });
  const droppedSelf = (t.registrations||[]).filter(r=>r.self && !checked.includes(r.playerId)).map(r=>r.playerId);
  t.registrations = checked.map(pid=>prev[pid] || {playerId:pid, date:new Date().toISOString()});
  DB.set('tournaments', all);
  // Self-registrations are also removed from the server's registration list.
  droppedSelf.forEach(pid=>removeSelfRegistration(tid, pid));
  closeModal();
  rerender();
  toast(`Saved ${checked.length} player${checked.length!==1?'s':''}`);
}

/* ---- Forfeit: a player who leaves the tournament. Each of their group-stage matches becomes a 3-0 win for the opponent
   (if both players forfeited, the match counts as not played: 0-0, no points). Undo puts the old scores back. ---- */
const isGroupFx = (t, f) => t.format==='league' || !!f.group;
const hasForfeited = (t, pid) => (t.forfeits||[]).includes(pid);
function applyForfeits(t){
  const out = new Set(t.forfeits||[]), now = new Date().toISOString();
  (t.fixtures||[]).forEach(f=>{
    if(!isGroupFx(t, f)) return;
    const a = out.has(f.team1), b = out.has(f.team2);
    if(!a && !b){
      if(f.forfeit){ const p = f.preForfeit || {}; f.score1 = p.score1 ?? null; f.score2 = p.score2 ?? null;
        if(p.autoDraw) f.autoDraw = true; else delete f.autoDraw; if(p.scoredAt) f.scoredAt = p.scoredAt; else delete f.scoredAt;
        delete f.forfeit; delete f.preForfeit }
      return;
    }
    const want = a && b ? 'both' : a ? f.team1 : f.team2;
    if(f.forfeit===want) return;
    if(!f.forfeit) f.preForfeit = {score1:f.score1 ?? null, score2:f.score2 ?? null, autoDraw:!!f.autoDraw, scoredAt:f.scoredAt || null};
    f.forfeit = want; f.scoredAt = now;
    if(want==='both'){ f.score1 = 0; f.score2 = 0; f.autoDraw = true }
    else { delete f.autoDraw; f.score1 = a ? 0 : 3; f.score2 = a ? 3 : 0 }
  });
  t.resultsAt = now;
}
async function forfeitPlayer(tid, pid){
  if(!isAdmin()){ toast('Admin access required', true); return }
  const t0 = STORE.tournaments.find(x=>x.id===tid); if(!t0) return;
  const fx = (t0.fixtures||[]).filter(f=>isGroupFx(t0, f) && (f.team1===pid || f.team2===pid));
  if(!fx.length){ toast('This player has no group-stage matches', true); return }
  const played = fx.filter(realResult).length;
  const ok = await confirmDialog('Forfeit player', `${playerName(pid)} forfeits the tournament. All ${fx.length} of their ${t0.format==='league'?'league':'group-stage'} matches become 3–0 wins for their opponents${played?`, including the ${played} already played`:''}. You can undo this later.`, 'Forfeit');
  if(!ok) return;
  const {all, t} = getT(tid);
  t.forfeits = [...new Set([...(t.forfeits||[]), pid])];
  applyForfeits(t);
  DB.set('tournaments', all); rerender();
  toast(`${playerName(pid)} forfeited · ${fx.length} matches given 3–0 to the opponents`);
}
async function undoForfeit(tid, pid){
  if(!isAdmin()){ toast('Admin access required', true); return }
  const ok = await confirmDialog('Undo forfeit', `Bring ${playerName(pid)} back? Their matches get the scores they had before the forfeit.`, 'Undo forfeit');
  if(!ok) return;
  const {all, t} = getT(tid);
  t.forfeits = (t.forfeits||[]).filter(x=>x!==pid);
  if(!t.forfeits.length) delete t.forfeits;
  applyForfeits(t);
  DB.set('tournaments', all); rerender();
  toast('Forfeit undone');
}

async function unregisterPlayer(tid, playerId){
  const self = (STORE.tournaments.find(x=>x.id===tid)?.registrations||[]).find(r=>r.playerId===playerId)?.self;
  const ok = await confirmDialog('Remove player', `Remove ${playerName(playerId)} from this tournament?`, 'Remove');
  if(!ok) return;
  if(self && STORE.mode==='shared'){
    if(!(await removeSelfRegistration(tid, playerId))) return;
    toast('Registration removed'); return;
  }
  const {all, t} = getT(tid);
  t.registrations = (t.registrations||[]).filter(r=>r.playerId!==playerId);
  DB.set('tournaments', all);
  rerender();
  toast('Player removed');
}

/* =========================
   STANDINGS
   ========================= */
let selectedGroup = null;
let fixtureQuery = '';

function groupSwitcher(t, onPick){
  if(!t.groupData || t.groupData.length<2) return '';
  const cur = currentGroup(t);
  return `<div class="segmented" role="group" aria-label="Choose group">
    <button type="button" class="seg ${cur==='*'?'active':''}" aria-pressed="${cur==='*'}" onclick="${onPick}('${t.id}','*')">All</button>
    ${t.groupData.map(g=>`<button type="button" class="seg ${g.name===cur?'active':''}" aria-pressed="${g.name===cur}" onclick="${onPick}('${t.id}','${esc(g.name)}')">Group ${esc(g.name)}</button>`).join('')}
  </div>`;
}
function currentGroup(t){
  if(!t.groupData?.length) return null;
  if(selectedGroup==='*' || t.groupData.some(g=>g.name===selectedGroup)) return selectedGroup;
  return '*';
}
function pickGroup(tid, name){
  selectedGroup = name;
  const t = STORE.tournaments.find(x=>x.id===tid);
  const admin = isAdmin(), can = t.status==='active'||t.status==='completed';
  for(const [id, html] of [['tab-standings', ()=>renderStandingsTab(t, admin, can)], ['tab-fixtures', ()=>renderAllFixturesTab(t, admin, can)]]){
    const el = document.getElementById(id); if(!el) continue;
    if(el.classList.contains('hidden')){ el.innerHTML = ''; el.dataset.lazy = '1' } else { el.innerHTML = html(); delete el.dataset.lazy; softIn(el) }
  }
}

function standingsTable(t, g, highlightN){
  const rows = computeStandings(t, g);
  // Full view shows every column (GF, GA and NR); compact view keeps one line per player on phones.
  const full = standView()==='full';
  const hasNR = full;
  const groupFx = (t.fixtures||[]).filter(f=>f.group===g.name);
  const finished = groupFx.length>0 && groupFx.every(f=>hasScore(f.score1)&&hasScore(f.score2));
  const isLeague = t.format==='league';
  const chip = isLeague ? 'Champion' : 'Q';
  return `
    <div class="table-wrap">
      <table class="group-table ${full?'st-full':''}" style="--s:${hasNR?8:7}">
        ${full ? '<colgroup><col class="sc-pos"><col class="sc-name"><col class="sc-n"><col class="sc-n"><col class="sc-n"><col class="sc-n"><col class="sc-n"><col class="sc-g"><col class="sc-g"><col class="sc-gd"><col class="sc-pts"></colgroup>' : ''}
        <thead><tr><th scope="col">#</th><th scope="col">Player</th><th scope="col">P</th><th scope="col">W</th><th scope="col">D</th><th scope="col">L</th>${hasNR?'<th scope="col" class="nr" title="No result: not played by the deadline (0-0, no points)">NR</th>':''}<th scope="col" class="c-gf">GF</th><th scope="col" class="c-ga">GA</th><th scope="col">GD</th><th scope="col">Pts</th></tr></thead>
        <tbody>
          ${rows.map((row,i)=>{
            const p = STORE.players.find(x=>x.id===row.playerId) || {name:'Unknown player'};
            const gd = row.gf-row.ga, q = i<highlightN;
            return `<tr class="${q?'qualify':'out'} ${i===highlightN && i>0?'cut':''} tap-row" tabindex="0" role="button" aria-label="${esc(p.name)}: see matches" onclick="openPlayerMatches('${t.id}','${row.playerId}')" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();openPlayerMatches('${t.id}','${row.playerId}')}">
              <td><span class="pos">${i+1}</span></td>
              <td><span class="who">${renderAvatar(p, 32)}<span style="min-width:0">${(()=>{ const m = /^(MG\s+)(.+)$/i.exec(p.name||''); return m ? `<span class="mg-pre">${esc(m[1])}</span>${esc(m[2])}` : esc(p.name) })()}</span>${q && finished?`<span class="q-chip${isLeague?' done':''}" title="${isLeague?'League winner':'Qualified for the knockouts'}">${chip}</span>`:''}</span></td>
              <td>${row.played}</td><td>${row.wins}</td><td>${row.draws}</td><td>${row.losses}</td>${hasNR?`<td class="nr">${row.nr||'<span class="dim">0</span>'}</td>`:''}
              <td class="c-gf">${row.gf}</td><td class="c-ga">${row.ga}</td><td class="c-gd ${gd>0?'pos-gd':gd<0?'neg-gd':''}" style="color:var(--text-2)">${gd>0?'+':''}${gd}</td>
              <td>${row.points}</td>
            </tr>`;
          }).join('')}
        </tbody>
      </table>
    </div>`;
}

function standView(){ try{ return localStorage.getItem('mg-st-view') || 'compact' }catch{ return 'compact' } }
function setStandView(v){ try{ localStorage.setItem('mg-st-view', v) }catch{} rerender() }
function renderStandingsTab(t, admin, canEditScores){
  if(!t.groupsDrawn || !t.groupData?.length){
    return `<div class="card empty"><div class="empty-title">${t.format==='league'?'League not started':'Groups not drawn yet'}</div><div class="text-sm">${admin?'Press Start tournament above to draw and create fixtures.':'Standings appear once the organisers start the tournament.'}</div></div>`;
  }
  const isLeague = t.format==='league';
  const cur = currentGroup(t);
  const groups = isLeague ? t.groupData : (cur==='*' ? t.groupData : t.groupData.filter(g=>g.name===cur));
  const q = isLeague ? 1 : t.qualifyPerGroup;
  const content = groups.map(g=>`<div class="group-block">${groups.length>1 || !isLeague && t.groupData.length>1 ? `<div class="group-title">Group ${esc(g.name)}</div>`:''}${standingsTable(t, g, q)}</div>`).join('');
  return `
    <div class="tabs-wrap">
      <span class="page-sub">${t.groupDeadline?`Deadline ${fmtDateTime(t.groupDeadline)}`:'3 pts win · 1 pt draw'}${updatedAtOf(t) ? `<br><span class="upd-inline">${ICON_CLOCK_SM} Standings updated ${whenText(updatedAtOf(t))}</span>` : ''}</span>
      ${isLeague ? '' : groupSwitcher(t, 'pickGroup')}
      <div class="segmented st-view-switch no-export" role="group" aria-label="Table view">
        ${[['compact','Compact'],['full','Full table']].map(([v,l])=>`<button type="button" class="seg ${standView()===v?'active':''}" aria-pressed="${standView()===v}" onclick="setStandView('${v}')">${l}</button>`).join('')}
      </div>
      <button type="button" class="export-btn no-export" onclick="exportAsJPEG('standingsExport','${slug(t.name)}_standings')">${ICON_DL} ${isLeague || t.groupData.length<2 ? 'Export standings' : cur && cur!=='*' ? `Export Group ${esc(cur)} standings` : 'Export standings · one page per group'}</button>
    </div>
    <section id="standingsExport" class="export-container" aria-label="${isLeague?'League table':'Group standings'}">
      <div class="export-header" style="margin-bottom:12px"><div class="export-title">${esc(t.name)}</div><div class="export-subtitle">${isLeague?'League table':'Group standings'} · ${fmtDate(new Date())}</div></div>
      ${content}
      <div class="section-foot" style="margin-top:14px">
        <span class="legend">${isLeague?'Top of the table is highlighted.':`Top ${q} in each group go through to the knockout stage. The dashed line is the cut-off; <span class="q-chip">Q</span> appears once the group is finished.`} Ties are split by goal difference, then goals scored.${standView()==='full' ? ' NR = not played by the deadline (0–0, no points).' : ''}${(t.fixtures||[]).some(f=>f.autoDraw) ? ' Matches not played by the deadline count as played, with no points.' : ''}</span><span class="legend no-export tap-hint">Tap a player to see their matches.</span>

      </div>
    </section>
    ${admin && scoreTabAvailable(t) ? `<div class="config-helper">Enter results in the <strong>Enter scores</strong> tab; the table updates instantly.</div>`:''}`;
}

function fixtureStage(t, f){ return t.format==='league' ? `MD ${f.matchday||'—'}` : `${esc(f.group)} · MD ${f.matchday||'—'}` }

function setFixtureQuery(tid, v){
  fixtureQuery = v;
  const t = STORE.tournaments.find(x=>x.id===tid);
  const body = document.getElementById('fixturesBody');
  if(body) body.innerHTML = fixtureRows(t, isAdmin(), t.status==='active');
}

function fixtureRows(t, admin, canEdit){
  const locked = groupLocked(t);
  const cur = t.format==='league' ? '*' : currentGroup(t);
  const q = fixtureQuery.trim().toLowerCase();
  const done = f => hasScore(f.score1) && hasScore(f.score2);
  // Played matches first (latest result on top), then pending matches in schedule order.
  const list = (t.fixtures||[]).map((f,i)=>({f,i})).filter(({f})=>(cur==='*' || f.group===cur) && (!q || playerName(f.team1).toLowerCase().includes(q) || playerName(f.team2).toLowerCase().includes(q)))
    .sort((a,b)=> (done(b.f)-done(a.f)) || (done(a.f) ? String(b.f.scoredAt||'').localeCompare(String(a.f.scoredAt||'')) : 0) || a.i-b.i).map(x=>x.f);
  if(!list.length){
    // Searching inside one group: offer the other groups when the player is there.
    const elsewhere = q && cur!=='*' ? (t.fixtures||[]).filter(f=>f.group!==cur && (playerName(f.team1).toLowerCase().includes(q) || playerName(f.team2).toLowerCase().includes(q))) : [];
    const groups = [...new Set(elsewhere.map(f=>f.group))];
    return `<tr><td colspan="5" class="t-center text-muted" style="padding:32px">${elsewhere.length
      ? `No matches for “${esc(fixtureQuery.trim())}” in Group ${esc(cur)}.<br><button type="button" class="btn btn-secondary btn-sm" style="margin-top:12px" onclick="pickGroup('${t.id}','${groups.length===1?esc(groups[0]):'*'}')">Show in ${groups.length===1?`Group ${esc(groups[0])}`:'all groups'} (${elsewhere.length})</button>`
      : 'No fixtures match.'}</td></tr>`;
  }
  return list.map(f=>{
    const done = hasScore(f.score1) && hasScore(f.score2);
    const p1 = STORE.players.find(p=>p.id===f.team1)||{name:'Unknown player'}, p2 = STORE.players.find(p=>p.id===f.team2)||{name:'Unknown player'};
    return `<tr>
      <td class="text-muted" style="white-space:nowrap">${fixtureStage(t,f)}</td>
      <td class="t-right"><span class="who right" style="${done&&f.score1>f.score2?'color:var(--primary-dark)':''}">${esc(p1.name)}${renderAvatar(p1,30)}</span></td>
      <td class="t-center"><span class="result-pill ${done?'':'pending'}">${done?`${f.score1} – ${f.score2}`:'vs'}</span></td>
      <td><span class="who" style="${done&&f.score2>f.score1?'color:var(--primary-dark)':''}">${renderAvatar(p2,30)}${esc(p2.name)}</span></td>
      <td class="t-right">${done ? `${f.forfeit ? `<span class="badge badge-ff" title="${f.forfeit==='both' ? 'Both players forfeited: no points' : esc(playerName(f.forfeit))+' forfeited the tournament: 3-0 to the opponent'}">Forfeit${f.forfeit==='both'?' · 0 pts':''}</span>` : f.autoDraw ? '<span class="badge badge-np" title="Not played by the deadline: recorded 0-0, no points">Not played · 0 pts</span>' : '<span class="badge badge-completed">Completed</span>'}` : `<span class="badge badge-pending">Pending</span>`}</td>
    </tr>`;
  }).join('');
}

/* ---- Enter scores (organisers): one card per match, typed straight in ---- */
let qsQuery = '', qsGroup = '*', qsFilter = 'todo', qsLimit = 40, qsRecent = [], qsFocus = null;
function scoreTabAvailable(t){ return !!t && !isFriendly(t) && t.status==='active' && ((t.fixtures||[]).length > 0 || !!t.knockoutDrawn) }
let qsStage = null;   // 'group' | 'ko'; null = pick by what is being played
function qsStageOf(t){
  const hasG = (t.fixtures||[]).length > 0, hasK = !!t.knockoutDrawn && (t.knockoutBracket||[]).length > 0;
  if(qsStage==='ko' && hasK) return 'ko';
  if(qsStage==='group' && hasG) return 'group';
  if(!hasG) return 'ko';
  if(!hasK) return 'group';
  return (t.fixtures||[]).every(fxDone) || groupLocked(t) ? 'ko' : 'group';
}
/* Knockout ties ready to score: both players known, not a bye. */
let qsRound = '*';
function kqMatches(t){
  const q = qsQuery.trim().toLowerCase(), out = [];
  (t.knockoutBracket||[]).forEach((round, ri)=>round.forEach((m, mi)=>{
    if(!m || m.isBye || !m.team1 || !m.team2) return;
    if(qsRound!=='*' && +qsRound!==ri) return;
    if(qsFilter==='todo' ? m.winner : !m.winner) return;
    if(q && !playerName(m.team1).toLowerCase().includes(q) && !playerName(m.team2).toLowerCase().includes(q)) return;
    out.push({m, ri, k: ri*100+mi});
  }));
  return qsFilter==='done' ? out.sort((a,b)=>String(b.m.scoredAt||'').localeCompare(String(a.m.scoredAt||'')) || a.k-b.k) : out;
}
function kqCard(t, {m, ri}){
  const px = 'kq_'+m.id, legs = koLegs(t, m), played = legs.filter(l=>hasScore(l[0]) && hasScore(l[1])).length;
  const st = m.winner ? `<span class="qs-when">${m.scoredAt ? esc(whenText(m.scoredAt)) : 'Decided'}</span>` : played ? `<span class="badge badge-pending">${played}/${legs.length} played</span>` : '';
  const dl = t.rules?.roundDeadlines?.[(t.knockoutBracket[ri]||[])[0]?.round];
  return `<article class="qs-card kq-card ${m.winner?'is-done':''}" id="kqc_${m.id}" data-tid="${t.id}" data-ri="${ri}" data-mid="${m.id}">
      <header class="qs-head"><span>${esc(koCode(t, m))}${koTag(m) ? ` · ${esc(koTag(m))}` : ''}${dl && !m.winner ? ` · Deadline ${esc(fmtShort(dl))}` : ''}</span>${st}</header>
      <div class="kq-body" onkeydown="kqKey(event,'${t.id}',${ri},'${m.id}')">${koEntryHTML(t, m, ri, px)}</div>
      <footer class="qs-foot">
        ${m.winner || played ? `<button type="button" class="btn btn-ghost btn-sm" onclick="clearKnockoutResult('${t.id}',${ri},'${m.id}')">Clear</button>` : ''}
        <button type="button" class="btn btn-primary btn-sm qs-save" onclick="kqSave('${t.id}',${ri},'${m.id}')">${ic('check',16)}<span>${m.winner ? 'Update' : 'Save result'}</span></button>
      </footer>
    </article>`;
}
function kqListHTML(t){
  const list = kqMatches(t), shown = list.slice(0, qsLimit);
  if(!list.length){
    const q = qsQuery.trim();
    return `<div class="qs-empty">${ic(q ? 'search' : 'circle-check', 28)}<b>${q ? `No ${qsFilter==='todo'?'ties to play':'decided ties'} for “${esc(q)}”` : qsFilter==='todo' ? 'No ties waiting for a result' : 'No knockout results yet'}</b><span>${qsFilter==='todo' ? 'Ties show here once both players are known.' : 'Decided ties show here, newest first.'}</span></div>`;
  }
  return `<div class="qs-grid kq-grid">${shown.map(x=>kqCard(t, x)).join('')}</div>
    ${list.length > shown.length ? `<button type="button" class="btn btn-secondary qs-more" onclick="qsLimit+=40; qsRefresh('${t.id}')">Show more</button>` : ''}`;
}
function kqMount(t){ document.querySelectorAll('#qsList .kq-card').forEach(c=>koPreview(c.dataset.tid, +c.dataset.ri, c.dataset.mid, 'kq_'+c.dataset.mid)) }
/* Enter moves to the next score box in the card; on the last one it saves. */
function kqKey(e, tid, ri, mid){
  if(e.key!=='Enter' || e.isComposing || !(e.target instanceof HTMLInputElement)) return;
  e.preventDefault();
  const card = document.getElementById('kqc_'+mid);
  const ins = [...card.querySelectorAll('input.ko-input')].filter(x=>!x.disabled && x.offsetParent!==null);
  const i = ins.indexOf(e.target);
  if(i>=0 && i<ins.length-1){ ins[i+1].focus(); ins[i+1].select(); return }
  kqSave(tid, ri, mid);
}
function kqSave(tid, ri, mid){
  if(!isAdmin()){ toast('Admin access required', true); return }
  const t = STORE.tournaments.find(x=>x.id===tid), m = t?.knockoutBracket?.[ri]?.find(x=>x.id===mid);
  if(!m){ toast('This tie is no longer in the bracket. Refresh and try again.', true); return }
  const legs = koReadInputs(koFmt(t, m), 'kq_'+mid).legs;
  if(!legs.some(l=>hasScore(l[0]) || hasScore(l[1]))){ toast('Enter the score first', true); return }
  if(document.activeElement && document.activeElement.blur) document.activeElement.blur();
  if(koChanges(t, m, koReadInputs(koFmt(t, m), 'kq_'+mid)).length){ confirmKoSave(tid, ri, mid, 'kq_'+mid); return }
  saveKnockoutMatch(tid, ri, mid, false, false, 'kq_'+mid);
  const m2 = STORE.tournaments.find(x=>x.id===tid)?.knockoutBracket?.[ri]?.find(x=>x.id===mid);
  if(m2 && m2.scoredAt) qsRecent = [{tid, fid:mid, ko:true}, ...qsRecent.filter(r=>r.fid!==mid)].slice(0, 8);
}
const fxDone = f => hasScore(f.score1) && hasScore(f.score2);
function qsMatches(t){
  const q = qsQuery.trim().toLowerCase();
  return (t.fixtures||[]).map((f,i)=>({f,i}))
    .filter(({f})=> (qsGroup==='*' || f.group===qsGroup) && (qsFilter==='todo' ? !fxDone(f) : fxDone(f)) && (!q || playerName(f.team1).toLowerCase().includes(q) || playerName(f.team2).toLowerCase().includes(q)))
    .sort((a,b)=> qsFilter==='done' ? String(b.f.scoredAt||'').localeCompare(String(a.f.scoredAt||'')) || a.i-b.i : a.i-b.i)
    .map(x=>x.f);
}
/* One match. To play: − / + steppers (the number can also be typed). Played: a scoreboard; Edit opens the steppers. */
function qsStepper(t, f, n, p, v, done, px='qs'){
  return `<span class="qs-step">
      <button type="button" class="qs-pm" tabindex="-1" aria-label="One goal less for ${esc(p.name)}" onclick="qsBump('${t.id}','${f.id}',${n},-1,'${px}')">${ic('minus',20)}</button>
      <input class="qs-in" id="${px}${n}_${f.id}" type="number" inputmode="numeric" pattern="[0-9]*" min="0" max="99" enterkeyhint="${n===1?'next':'done'}" value="${done?v:''}" placeholder="–" aria-label="${esc(p.name)} goals" oninput="qsDirty('${t.id}','${f.id}','${px}')" onfocus="this.select()" onkeydown="qsKey(event,'${t.id}','${f.id}',${n},'${px}')">
      <button type="button" class="qs-pm plus" tabindex="-1" aria-label="One goal more for ${esc(p.name)}" onclick="qsBump('${t.id}','${f.id}',${n},1,'${px}')">${ic('plus',20)}</button>
    </span>`;
}
function qsCard(t, f, locked, px='qs'){
  const inPm = px!=='qs';
  const p1 = STORE.players.find(p=>p.id===f.team1)||{name:'Unknown player'}, p2 = STORE.players.find(p=>p.id===f.team2)||{name:'Unknown player'};
  const done = fxDone(f), fixed = locked || !!f.forfeit, real = done && !f.autoDraw;
  const win = n => done && (n===1 ? f.score1>f.score2 : f.score2>f.score1);
  const where = t.format==='league' ? `Matchday ${f.matchday||'–'}` : `Group ${esc(f.group)} · Matchday ${f.matchday||'–'}`;
  const tag = f.forfeit ? '<span class="badge badge-ff">Forfeit</span>' : f.autoDraw ? '<span class="badge badge-np">Not played · 0 pts</span>' : done && f.scoredAt ? `<span class="qs-when">${esc(whenText(f.scoredAt))}</span>` : '';
  const who = (p, n) => `<span class="qs-who">${renderAvatar(p,34)}<b>${esc(p.name)}</b></span>`;
  // Saved result: scoreboard, read-only until Edit.
  const board = `<div class="qs-board">
      <span class="qs-bp ${win(1)?'win':''}">${renderAvatar(p1,32)}<b>${esc(p1.name)}</b></span>
      <span class="qs-bs"><b class="${win(1)?'win':''}">${hasScore(f.score1)?f.score1:'–'}</b><i>–</i><b class="${win(2)?'win':''}">${hasScore(f.score2)?f.score2:'–'}</b></span>
      <span class="qs-bp r ${win(2)?'win':''}"><b>${esc(p2.name)}</b>${renderAvatar(p2,32)}</span>
    </div>`;
  const editor = `<div class="qs-sides">
      <div class="qs-side ${win(1)?'win':''}">${who(p1,1)}${qsStepper(t, f, 1, p1, f.score1, done, px)}</div>
      <div class="qs-side ${win(2)?'win':''}">${who(p2,2)}${qsStepper(t, f, 2, p2, f.score2, done, px)}</div>
    </div>`;
  if(fixed) return `<article class="qs-card is-done" id="${px}c_${f.id}">
      <header class="qs-head"><span>${where}</span>${tag}</header>
      ${board}
      ${f.forfeit ? '<p class="qs-note">Undo the forfeit in the Players tab to change it.</p>' : ''}
    </article>`;
  if(real) return `<article class="qs-card is-done ${inPm?'editing':''}" id="${px}c_${f.id}" aria-label="${esc(p1.name)} ${f.score1}–${f.score2} ${esc(p2.name)}">
      <header class="qs-head"><span>${where}</span>${tag}</header>
      <div class="qs-viewpart">
        ${board}
        <button type="button" class="qs-editbtn" onclick="qsEdit('${f.id}', true, '${px}')">${ic('square-pen',16)}<span>Edit</span></button>
      </div>
      <div class="qs-editpart">
        <p class="qs-was">Saved result <b>${f.score1}–${f.score2}</b>. Change it with − and +, then Save change.</p>
        ${editor}
        <footer class="qs-foot">
          <button type="button" class="btn btn-ghost btn-sm qs-clear" onclick="${inPm ? `pmClear('${t.id}','${f.id}')` : `clearFixtureResult('${t.id}','${f.id}')`}">${ic('trash-2',15)}<span>Clear result</span></button>
          <span class="qs-msg" id="${px}m_${f.id}" role="status"></span>
          <button type="button" class="btn btn-secondary btn-sm" onclick="${inPm ? 'pmBack()' : `qsEdit('${f.id}', false, '${px}')`}">Cancel</button>
          <button type="button" class="btn btn-primary btn-sm qs-save" id="${px}b_${f.id}" onclick="qsSave('${t.id}','${f.id}','${px}')" disabled>${ic('check',16)}<span>Save change</span></button>
        </footer>
      </div>
    </article>`;
  return `<article class="qs-card" id="${px}c_${f.id}" aria-label="${esc(p1.name)} against ${esc(p2.name)}">
      <header class="qs-head"><span>${where}</span>${tag}</header>
      ${editor}
      <footer class="qs-foot">
        <span class="qs-msg" id="${px}m_${f.id}" role="status"></span>
        <button type="button" class="btn btn-primary btn-sm qs-save" id="${px}b_${f.id}" onclick="qsSave('${t.id}','${f.id}','${px}')" disabled>${ic('check',16)}<span>Save result</span></button>
      </footer>
    </article>`;
}
/* − / +: the first tap on an empty match sets both sides to 0, so 1–0 is a single tap. */
function qsBump(tid, fid, n, d, px='qs'){
  const a = document.getElementById(px+'1_'+fid), b = document.getElementById(px+'2_'+fid); if(!a || !b) return;
  if(a.value==='' && b.value===''){ a.value = 0; b.value = 0 }
  const el = n===1 ? a : b, other = n===1 ? b : a;
  if(other.value==='') other.value = 0;
  const cur = parseInt(el.value, 10);
  el.value = Math.max(0, Math.min(99, (Number.isFinite(cur) ? cur : 0) + d));
  el.classList.remove('bump'); void el.offsetWidth; el.classList.add('bump');
  qsDirty(tid, fid, px);
}
function qsListHTML(t){
  const locked = groupLocked(t), list = qsMatches(t), shown = list.slice(0, qsLimit);
  if(!list.length){
    const q = qsQuery.trim();
    return `<div class="qs-empty">${ic(q ? 'search' : 'circle-check', 28)}<b>${q ? `No ${qsFilter==='todo'?'matches to play':'played matches'} for “${esc(q)}”` : qsFilter==='todo' ? 'Every match here has a result' : 'No results yet'}</b><span>${q ? (qsGroup!=='*' ? 'The player may be in another group. Choose All groups.' : 'Check the spelling, or look under the other list.') : qsFilter==='todo' ? 'Open Played to change a result.' : 'Results you enter show here, newest first.'}</span></div>`;
  }
  return `<div class="qs-grid">${shown.map(f=>qsCard(t, f, locked)).join('')}</div>
    ${list.length > shown.length ? `<button type="button" class="btn btn-secondary qs-more" onclick="qsLimit+=40; qsRefresh('${t.id}')">Show ${Math.min(40, list.length-shown.length)} more of ${list.length - shown.length}</button>` : ''}`;
}
function renderScoresTab(t){
  if(!scoreTabAvailable(t)) return `<div class="card empty"><div class="empty-title">Scores open when the tournament starts</div></div>`;
  const stage = qsStageOf(t);
  if(stage==='ko') return renderKoScores(t);
  const fx = t.fixtures||[], locked = groupLocked(t);
  if(locked) qsFilter = 'done';
  if(qsGroup!=='*' && !(t.groupData||[]).some(g=>g.name===qsGroup)) qsGroup = '*';
  const inG = f => qsGroup==='*' || f.group===qsGroup;
  const todo = fx.filter(f=>inG(f) && !fxDone(f)).length, played = fx.filter(f=>inG(f) && fxDone(f)).length;
  const all = fx.filter(fxDone).length, pct = fx.length ? Math.round(all/fx.length*100) : 0;
  const groups = (t.groupData||[]).map(g=>g.name);
  const recent = qsRecent.filter(r=>r.tid===t.id).map(r=>({r, f:fx.find(x=>x.id===r.fid)})).filter(x=>x.f && fxDone(x.f)).slice(0,4);
  return `<section class="qs" aria-label="Enter scores">
    ${qsStageSwitch(t, 'group')}
    <div class="qs-top">
      <div class="qs-prog">
        <div class="qs-prog-row"><b>${all} of ${fx.length} matches played</b><span>${pct}%</span></div>
        <span class="qs-bar"><i style="width:${Math.max(2,pct)}%"></i></span>
        ${t.groupDeadline ? `<span class="qs-dl">${ic('clock',14)}Deadline ${esc(fmtDateTime(t.groupDeadline))} · ${cdInline(t.groupDeadline)}</span>` : ''}
      </div>
      ${locked ? `<div class="lock-note locked">${ICON_LOCK}<span><b>Results are final.</b> They locked 30 minutes after the deadline.</span></div>` : ''}
      <label class="pl-search qs-search">${ic('search',18)}<input type="search" id="qsSearch" placeholder="Find a player" aria-label="Find a player's matches" autocomplete="off" value="${esc(qsQuery)}" oninput="qsQuery=this.value; qsLimit=40; qsRefresh('${t.id}')"></label>
      <div class="qs-filters">
        ${locked ? '' : `<div class="seg-group" role="group" aria-label="Which matches">
          <button type="button" class="seg ${qsFilter==='todo'?'active':''}" aria-pressed="${qsFilter==='todo'}" onclick="qsFilter='todo'; qsLimit=40; rerender(); softIn(document.getElementById('qsList'))">To play <span class="seg-n">${todo}</span></button>
          <button type="button" class="seg ${qsFilter==='done'?'active':''}" aria-pressed="${qsFilter==='done'}" onclick="qsFilter='done'; qsLimit=40; rerender(); softIn(document.getElementById('qsList'))">Played <span class="seg-n">${played}</span></button>
        </div>`}
        ${groups.length ? `<div class="qs-groups" role="group" aria-label="Group">${['*', ...groups].map(g=>`<button type="button" class="qs-chip ${qsGroup===g?'active':''}" aria-pressed="${qsGroup===g}" onclick="qsGroup='${esc(g)}'; qsLimit=40; rerender(); softIn(document.getElementById('qsList'))">${g==='*' ? 'All groups' : 'Group '+esc(g)}</button>`).join('')}</div>` : ''}
      </div>
    </div>
    ${recent.length ? `<div class="qs-recent" aria-label="Just saved"><span class="qs-recent-h">${ic('circle-check',16)}Just saved</span>${recent.map(({f})=>`<button type="button" class="qs-rchip" onclick="editFixtureScore('${t.id}','${f.id}')" title="Change this result">${esc(playerName(f.team1))} <b>${f.score1}–${f.score2}</b> ${esc(playerName(f.team2))}</button>`).join('')}</div>` : ''}
    <div id="qsList">${qsListHTML(t)}</div>
  </section>`;
}
function softIn(el){ if(!el) return; el.classList.remove('soft-in'); void el.offsetWidth; el.classList.add('soft-in'); setTimeout(()=>el.classList.remove('soft-in'), 400) }
function qsRefresh(tid){
  const t = STORE.tournaments.find(x=>x.id===tid), el = document.getElementById('qsList'); if(!t || !el) return;
  if(qsStageOf(t)==='ko'){ el.innerHTML = kqListHTML(t); kqMount(t) } else el.innerHTML = qsListHTML(t);
}
function qsStageSwitch(t, stage){
  const hasG = (t.fixtures||[]).length > 0, hasK = !!t.knockoutDrawn && (t.knockoutBracket||[]).length > 0;
  if(!(hasG && hasK)) return '';
  return `<div class="seg-group qs-stage" role="group" aria-label="Stage">
    <button type="button" class="seg ${stage==='group'?'active':''}" aria-pressed="${stage==='group'}" onclick="qsStage='group'; qsFilter='todo'; qsLimit=40; rerender(); softIn(document.getElementById('qsList'))">${t.format==='league' ? 'League' : 'Group stage'}</button>
    <button type="button" class="seg ${stage==='ko'?'active':''}" aria-pressed="${stage==='ko'}" onclick="qsStage='ko'; qsFilter='todo'; qsLimit=40; rerender(); softIn(document.getElementById('qsList'))">Knockout</button>
  </div>`;
}
function renderKoScores(t){
  const rounds = t.knockoutBracket||[];
  if(!t.knockoutDrawn || !rounds.length) return `${qsStageSwitch(t,'ko')}<div class="card empty"><div class="empty-title">Bracket not drawn yet</div></div>`;
  if(qsRound!=='*' && !rounds[+qsRound]) qsRound = '*';
  const ready = m => m && !m.isBye && m.team1 && m.team2;
  const inR = ri => qsRound==='*' || +qsRound===ri;
  let todo = 0, done = 0, allT = 0, allD = 0;
  rounds.forEach((r,ri)=>r.forEach(m=>{ if(!m || m.isBye) return; allT++; if(m.winner) allD++; if(!ready(m) || !inR(ri)) return; if(m.winner) done++; else todo++ }));
  const pct = allT ? Math.round(allD/allT*100) : 0;
  const cur = rounds.find(r=>r.some(m=>ready(m) && !m.winner));
  const dl = cur && t.rules?.roundDeadlines?.[cur[0]?.round];
  const recent = qsRecent.filter(r=>r.tid===t.id && r.ko).map(r=>rounds.flat().find(m=>m && m.id===r.fid)).filter(m=>m && m.winner).slice(0,4);
  const tot = m => { const r = koResult(t, m); return r.total ? `${r.total[0]}–${r.total[1]}` : '' };
  setTimeout(()=>kqMount(t), 0);
  return `<section class="qs" aria-label="Enter knockout scores">
    ${qsStageSwitch(t, 'ko')}
    <div class="qs-top">
      <div class="qs-prog">
        <div class="qs-prog-row"><b>${allD} of ${allT} ties decided</b><span>${pct}%</span></div>
        <span class="qs-bar"><i style="width:${Math.max(2,pct)}%"></i></span>
        <span class="qs-dl">${ic('swords',14)}${esc(koFmtLabel(t))}${cur ? ` · Now: ${esc(cur[0]?.round||'')}` : ''}${dl ? ` · Deadline ${esc(fmtShort(dl))} · ${cdInline(dl)}` : ''}</span>
      </div>
      <label class="pl-search qs-search">${ic('search',18)}<input type="search" id="qsSearch" placeholder="Find a player" aria-label="Find a player's ties" autocomplete="off" value="${esc(qsQuery)}" oninput="qsQuery=this.value; qsLimit=40; qsRefresh('${t.id}')"></label>
      <div class="qs-filters">
        <div class="seg-group" role="group" aria-label="Which ties">
          <button type="button" class="seg ${qsFilter==='todo'?'active':''}" aria-pressed="${qsFilter==='todo'}" onclick="qsFilter='todo'; qsLimit=40; rerender(); softIn(document.getElementById('qsList'))">To play <span class="seg-n">${todo}</span></button>
          <button type="button" class="seg ${qsFilter==='done'?'active':''}" aria-pressed="${qsFilter==='done'}" onclick="qsFilter='done'; qsLimit=40; rerender(); softIn(document.getElementById('qsList'))">Decided <span class="seg-n">${done}</span></button>
        </div>
        ${rounds.length>1 ? `<div class="qs-groups" role="group" aria-label="Round">${[['*','All rounds'], ...rounds.map((r,ri)=>[String(ri), r[0]?.round || 'Round '+(ri+1)])].map(([v,l])=>`<button type="button" class="qs-chip ${String(qsRound)===v?'active':''}" aria-pressed="${String(qsRound)===v}" onclick="qsRound='${v}'; qsLimit=40; rerender(); softIn(document.getElementById('qsList'))">${esc(l)}</button>`).join('')}</div>` : ''}
      </div>
    </div>
    ${recent.length ? `<div class="qs-recent" aria-label="Just saved"><span class="qs-recent-h">${ic('circle-check',16)}Just saved</span>${recent.map(m=>`<span class="qs-rchip">${esc(playerName(m.team1))} <b>${tot(m)}</b> ${esc(playerName(m.team2))}</span>`).join('')}</div>` : ''}
    <div id="qsList">${kqListHTML(t)}</div>
  </section>`;
}
/* A saved result shows as a scoreboard until Edit; Cancel puts the saved score back. */
function qsEdit(fid, on, px='qs'){
  const card = document.getElementById(px+'c_'+fid); if(!card) return;
  card.classList.toggle('editing', on);
  const t = STORE.tournaments.find(x=>(x.fixtures||[]).some(y=>y.id===fid)), f = t?.fixtures.find(y=>y.id===fid);
  if(f) [1,2].forEach(n=>{ const i = document.getElementById(`${px}${n}_${fid}`); if(i) i.value = n===1 ? f.score1 : f.score2 });
  const b = document.getElementById(px+'b_'+fid); if(b) b.disabled = true;
  const m = document.getElementById(px+'m_'+fid); if(m) m.textContent = '';
  if(on) card.scrollIntoView({block:'nearest', behavior:'smooth'});
}
function qsRead(fid, px='qs'){ return [readScore(px+'1_'+fid), readScore(px+'2_'+fid)] }
function qsDirty(tid, fid, px='qs'){
  const [a, b] = qsRead(fid, px), btn = document.getElementById(px+'b_'+fid), msg = document.getElementById(px+'m_'+fid);
  const f = STORE.tournaments.find(x=>x.id===tid)?.fixtures?.find(x=>x.id===fid);
  const ok = a!==null && b!==null && !Number.isNaN(a) && !Number.isNaN(b) && a<=99 && b<=99;
  const same = f && fxDone(f) && f.score1===a && f.score2===b && !f.autoDraw;
  if(btn) btn.disabled = !ok || same;
  if(msg) msg.textContent = (Number.isNaN(a) || Number.isNaN(b)) ? 'Whole numbers only' : '';
}
function qsKey(e, tid, fid, n, px='qs'){
  if(e.key!=='Enter' || e.isComposing) return;
  e.preventDefault();
  if(n===1){ const b = document.getElementById(px+'2_'+fid); b?.focus(); b?.select(); return }
  qsSave(tid, fid, px);
}
function qsSave(tid, fid, px='qs'){
  if(!isAdmin()){ toast('Admin access required', true); return }
  const [s1, s2] = qsRead(fid, px);
  if(s1===null || s2===null || Number.isNaN(s1) || Number.isNaN(s2) || s1>99 || s2>99){ toast('Enter both scores as whole numbers', true); return }
  const {all, t} = getT(tid);
  if(groupLocked(t)){ toast('Group stage results are locked (30 minutes after the deadline)', true); rerender(); return }
  const f = t.fixtures.find(x=>x.id===fid); if(!f) return;
  if(f.forfeit){ toast('This match is a forfeit. Undo the forfeit in the Players tab to change it.', true); return }
  if(fxDone(f) && !f.autoDraw){
    if(f.score1===s1 && f.score2===s2){ qsEdit(fid, false, px); return }
    confirmHTML('Change this result?', scoreChangeHTML([{p1:playerName(f.team1), p2:playerName(f.team2), from:`${f.score1}–${f.score2}`, to:`${s1}–${s2}`}]), 'Yes, change it')
      .then(ok=>{ if(ok){ setFixtureScore(tid, fid, s1, s2, `Changed: ${playerName(f.team1)} ${s1}–${s2} ${playerName(f.team2)}`); qsRecent = [{tid, fid}, ...qsRecent.filter(r=>r.fid!==fid)].slice(0, 8) } if(px!=='qs' && PM_OPEN){ PM_OPEN.fid = null; pmReopen() } });
    return;
  }
  // The next match in the list gets the cursor, so results can be typed one after another.
  const list = qsMatches(t), at = list.findIndex(x=>x.id===fid);
  qsFocus = px==='qs' && qsFilter==='todo' ? (list[at+1]?.id || null) : null;
  delete f.autoDraw;
  if(f.score1!==s1 || f.score2!==s2 || !f.scoredAt) f.scoredAt = new Date().toISOString();
  f.score1 = s1; f.score2 = s2;
  t.resultsAt = new Date().toISOString();
  DB.set('tournaments', all);
  qsRecent = [{tid, fid}, ...qsRecent.filter(r=>r.fid!==fid)].slice(0, 8);
  if(document.activeElement && document.activeElement.blur) document.activeElement.blur();
  if(px!=='qs' && PM_OPEN) PM_OPEN.fid = null;
  rerender();
  toast(`Saved: ${playerName(f.team1)} ${s1}–${s2} ${playerName(f.team2)}`);
  const next = qsFocus && document.getElementById('qs1_'+qsFocus); qsFocus = null;
  if(next && !matchMedia('(pointer:coarse)').matches) next.focus({preventScroll:false});
}

/* Fixtures tab: after the deadline, say until when scores can still be edited, then that they are locked. */
function groupLockNotice(t){
  if(t.format==='single_elimination' || !t.groupDeadline || t.status==='draft' || t.status==='open') return '';
  const d = deadlineMsOf(t.groupDeadline); if(!Number.isFinite(d) || Date.now() < d) return '';
  const at = groupLockAt(t), stage = t.format==='league' ? 'League' : 'Group stage';
  return groupLocked(t)
    ? `<div class="lock-note locked">${ICON_LOCK}<span><b>${stage} results are final.</b> They were locked 30 minutes after the deadline and can't be changed. Matches not played were recorded as 0–0 with no points.</span></div>`
    : `<div class="lock-note">⏳ <span><b>Deadline passed.</b> Unplayed matches were recorded as 0–0 with no points. Organisers can still correct scores until <b>${fmtDateTime(at)}</b>, then results lock.</span></div>`;
}
function renderAllFixturesTab(t, admin, canEditScores){
  const fixtures = t.fixtures || [];
  if(fixtures.length===0) return `<div class="card empty"><div class="empty-title">No fixtures yet</div><div class="text-sm">Fixtures are created when the tournament starts.</div></div>`;
  const played = fixtures.filter(f=>hasScore(f.score1)&&hasScore(f.score2)).length;
  const canEdit = t.status==='active';
  return `
    ${t.format==='league' ? '' : `<div class="tabs-wrap"><span class="page-sub">Pick a group or view all fixtures</span>${groupSwitcher(t, 'pickGroup')}</div>`}
    ${groupLockNotice(t)}
    ${admin && !canEditScores ? `<div class="locked-notice">Start the tournament to enter scores.</div>`:''}
    ${admin && scoreTabAvailable(t) ? `<button type="button" class="qs-jump" onclick="qsStage='group'; qsFilter='todo'; switchTab('tab-scores')">${ic('square-pen',18)}<span><b>Results are entered in Enter scores</b><small>This list is read-only. Open Enter scores to add, change or clear a result.</small></span>${ic('arrow-right',18)}</button>` : ''}
    <section id="fixturesExport" class="export-container" aria-label="Fixtures" style="display:flex;flex-direction:column;gap:14px">
      <div class="export-header"><div class="export-title">${esc(t.name)}</div><div class="export-subtitle">Fixtures &amp; results${t.groupDeadline?` · Deadline ${fmtDateTime(t.groupDeadline)}`:''}</div></div>
      <div class="flex-between no-export">
        <span class="page-sub">${played} of ${fixtures.length} matches played${(()=>{ const lr = lastResultOf(t); return lr ? `<br><span class="upd-inline">${ICON_CLOCK_SM} Last result ${whenText(lr.at)}: ${esc(playerName(lr.a))} ${lr.s} ${esc(playerName(lr.b))}</span>` : '' })()}</span>
        <label class="search-box" for="fx-search" style="width:240px;height:40px;border-radius:10px">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg>
          <input id="fx-search" type="search" placeholder="Search player…" aria-label="Search fixtures by player" value="${esc(fixtureQuery)}" oninput="setFixtureQuery('${t.id}', this.value)">
        </label>
        <button type="button" class="export-btn" onclick="exportAsJPEG('fixturesExport','${slug(t.name)}_fixtures')">${ICON_DL} ${t.format==='league' ? 'Export fixtures' : currentGroup(t) && currentGroup(t)!=='*' ? `Export Group ${esc(currentGroup(t))} fixtures` : 'Export fixtures · each group separately'}</button>
      </div>
      <div class="table-wrap">
        <table class="fx-table">
          <thead><tr><th scope="col">Stage</th><th scope="col" class="t-right">Home</th><th scope="col" class="t-center">Result</th><th scope="col">Away</th><th scope="col" class="t-right">Status</th></tr></thead>
          <tbody id="fixturesBody">${fixtureRows(t, admin, canEdit)}</tbody>
        </table>
      </div>

    </section>`;
}

/* =========================
   TOURNAMENT STATS
   Built from every result entered: group/league fixtures plus each knockout leg, game and tie-breaker match.
   ========================= */
function tournamentMatches(t){
  const out = [];
  (t.fixtures||[]).forEach(f=>{ if(realResult(f)) out.push({a:f.team1, b:f.team2, ga:+f.score1, gb:+f.score2, stage: t.format==='league' ? `Matchday ${f.matchday}` : `Group ${f.group} · MD ${f.matchday}`}) });
  (t.knockoutBracket||[]).forEach(round=>round.forEach(m=>{
    if(!m || m.isBye || !m.team1 || !m.team2) return;
    const labels = koLegLabels(koFmt(t, m));
    koLegs(t, m).forEach((l,i)=>{ if(hasScore(l[0]) && hasScore(l[1])) out.push({a:m.team1, b:m.team2, ga:+l[0], gb:+l[1], stage: `${m.round||'Knockout'}${labels[i]?' · '+labels[i]:''}`}) });
    if(m.tb && hasScore(m.tb.a) && hasScore(m.tb.b)) out.push({a:m.team1, b:m.team2, ga:+m.tb.a, gb:+m.tb.b, stage:`${m.round||'Knockout'} · Tie-breaker`});
  }));
  return out;
}
function tournamentStats(t){
  const matches = tournamentMatches(t);
  const S = {};
  const row = id => S[id] = S[id] || {id, p:0, w:0, d:0, l:0, gf:0, ga:0, cs:0, blank:0, form:[]};
  (t.registrations||[]).forEach(r=>row(r.playerId));
  matches.forEach(m=>{
    [[m.a,m.ga,m.gb],[m.b,m.gb,m.ga]].forEach(([id,f,a])=>{
      const r = row(id); r.p++; r.gf+=f; r.ga+=a;
      if(f>a) r.w++; else if(f<a) r.l++; else r.d++;
      if(a===0) r.cs++; if(f===0) r.blank++;
    });
  });
  // Players who forfeited the tournament are left out of the stat rankings (their opponents' results still count).
  const rows = Object.values(S).filter(r=>!hasForfeited(t, r.id)).map(r=>({...r, gd:r.gf-r.ga, gpg:r.p ? r.gf/r.p : 0, cpg:r.p ? r.ga/r.p : 0, pts:r.w*3+r.d}));
  return {matches, rows};
}
function statPlayer(id){ return STORE.players.find(p=>p.id===id) || {name: playerName(id)} }
/* A ranked list with shared positions: equal values share the place. */
function statRank(rows, val, desc=true){
  const list = rows.slice().sort((a,b)=> desc ? val(b)-val(a) : val(a)-val(b));
  list.forEach((r,i)=>{ r._v = val(r); r._rk = i && r._v===list[i-1]._v ? list[i-1]._rk : i+1 });
  return list;
}
/* Stat icons: one consistent line set (24px grid, 1.9 stroke), shown white on a coloured tile. */
const SI = (d) => `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const STAT_ICON = {
  goals: SI('<path d="M3 20V6l4-2h10l4 2v14"/><path d="M3 9h18M7 4v16M17 4v16M3 14h18"/><circle cx="12" cy="17" r="2.6" fill="#FFFFFF" stroke="none"/>'),
  shield: SI('<path d="M12 3 4.5 6v5.5c0 4.6 3.1 8.2 7.5 9.5 4.4-1.3 7.5-4.9 7.5-9.5V6z"/><path d="m8.8 12 2.3 2.3 4.2-4.6"/>'),
  plusminus: SI('<circle cx="12" cy="12" r="9"/><path d="M8.5 9h7M12 5.5v7M8.5 16h7"/>'),
  leak: SI('<path d="M3 20V6l4-2h10l4 2v14"/><path d="M3 9h18M7 4v16M17 4v16"/><path d="M12 10v7m-3-3 3 3 3-3"/>'),
  wins: SI('<path d="M7 4h10v4.5a5 5 0 0 1-10 0z"/><path d="M7 6H4.5a2.5 2.5 0 0 0 2.6 4M17 6h2.5a2.5 2.5 0 0 1-2.6 4M12 13.5V17M8.5 20.5h7M9.5 17h5"/>'),
  glove: SI('<path d="M7 21v-4.5L4.6 13a1.7 1.7 0 0 1 2.7-2l1.2 1.4V5.5a1.4 1.4 0 0 1 2.8 0V11m0-6.5a1.4 1.4 0 0 1 2.8 0V11m0-5a1.4 1.4 0 0 1 2.8 0V11m0-3a1.4 1.4 0 0 1 2.8 0v7.5c0 3-2 5.5-5 5.5H7z"/>'),
  pace: SI('<path d="M4.2 17a8.5 8.5 0 1 1 15.6 0"/><path d="m12 13 4-4.5"/><circle cx="12" cy="13" r="1.4" fill="#FFFFFF" stroke="none"/><path d="M7 7.5 8 8.5M12 5v1.5M17 7.5 16 8.5"/>'),
  draw: SI('<rect x="3" y="4" width="18" height="16" rx="4"/><path d="M8 10h8M8 14h8"/>'),
  matches: SI('<circle cx="12" cy="12" r="9"/><path d="m12 7.2 3.2 2.3-1.2 3.8h-4l-1.2-3.8z"/><path d="M12 3v4.2M20.5 9.5l-5.3 0M16.8 19.5 14 13.3M7.2 19.5 10 13.3M3.5 9.5h5.3"/>'),
  ball: SI('<circle cx="12" cy="12" r="9"/><path d="m12 7.2 3.2 2.3-1.2 3.8h-4l-1.2-3.8z"/>'),
  avg: SI('<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>'),
  bolt: SI('<path d="M13 2 4.5 13.5H12L11 22l8.5-11.5H12z"/>'),
  fire: SI('<path d="M12 22c4 0 7-2.8 7-7 0-3.3-2.2-5.6-3.6-7.2-.4 1.8-1.4 3-2.6 3.6.3-3.4-1.3-6.5-4.3-8.4.4 3.2-1.3 5.1-2.7 6.8A8.7 8.7 0 0 0 5 15c0 4.2 3 7 7 7z"/><path d="M12 22c-1.7 0-3-1.3-3-3.1 0-1.6 1.2-2.6 2.2-3.6.3 1 .9 1.6 1.6 1.9.1-1 .6-1.8 1.2-2.4.7 1 1 2 1 3.1 0 2.4-1.3 4.1-3 4.1z"/>'),
  h2hvs: SI('<circle cx="7" cy="8" r="2.8"/><circle cx="17" cy="8" r="2.8"/><path d="M2.5 19a4.5 4.5 0 0 1 9 0M12.5 19a4.5 4.5 0 0 1 9 0"/>'),
  unbeaten: SI('<path d="M12 3 4.5 6v5.5c0 4.6 3.1 8.2 7.5 9.5 4.4-1.3 7.5-4.9 7.5-9.5V6z"/><path d="m12 8 1.3 2.6 2.9.4-2.1 2 .5 2.9-2.6-1.4-2.6 1.4.5-2.9-2.1-2 2.9-.4z" fill="#FFFFFF" stroke="none"/>')
};
const statIco = (k, c) => `<span class="si si-${c}">${STAT_ICON[k]||''}</span>`;
const STAT_DEFS = rows => {
  const maxP = Math.max(0, ...rows.map(r=>r.p));
  const min = Math.max(1, Math.ceil(maxP/2));
  const minNote = min>1 ? `Players with ${min}+ matches` : '';
  const dec1 = v => (Math.round(v*10)/10).toFixed(1), sgn = v => (v>0?'+':'') + v;
  return {min, minNote, list: [
    {icon:'goals', c:'green', title:'Most goals scored', val:r=>r.gf, unit:'goals'},
    {icon:'shield', c:'blue', title:'Fewest conceded per match', hint: minNote || 'Goals conceded ÷ matches played', val:r=>r.cpg, desc:false, fmt:v=>(Math.round(v*100)/100).toFixed(2), unit:'per match', sub:r=>`${r.ga} conceded in ${r.p}`, short:r=>`${r.ga} in ${r.p}`, min},
    {icon:'plusminus', c:'gold', title:'Best goal difference', val:r=>r.gd, fmt:sgn, unit:'goal diff'},
    {icon:'wins', c:'purple', title:'Most wins', val:r=>r.w, unit:'wins'},
    {icon:'glove', c:'teal', title:'Most clean sheets', hint:'Matches without conceding', val:r=>r.cs, unit:'clean sheets'},
    {icon:'pace', c:'blue', title:'Goals per match', hint:minNote, val:r=>r.gpg, fmt:dec1, unit:'per match', min}
  ]};
};
/* Leaders and the next positions, everyone included when a position is shared. maxPos limits how far down the list goes. */
function statGroups(rows, d, maxPos){
  const pool = rows.filter(r=>r.p>0 && r.p>=(d.min||0));
  const list = statRank(pool, d.val, d.desc!==false);
  const groups = [];
  list.forEach(r=>{ const g = groups.at(-1); if(g && g.rk===r._rk) g.rows.push(r); else groups.push({rk:r._rk, v:r._v, rows:[r]}) });
  return groups.filter(g=>g.rk<=maxPos);
}
const namesOf = (rows, d) => rows.map(r=>esc(statPlayer(r.id).name) + (d?.short ? ` <small class="st-sub">(${esc(d.short(r))})</small>` : ''));
function statCard(d, rows, opts={}){
  const fmt = d.fmt || (v=>v);
  const groups = statGroups(rows, d, opts.maxPos || 5);
  const head = `<div class="st-head">${statIco(d.icon, d.c)}<div><b>${d.title}</b>${d.hint?`<span>${d.hint}</span>`:''}</div></div>`;
  if(!groups.length) return `<div class="st-card">${head}<div class="st-empty">No results yet</div></div>`;
  const [lead, ...rest] = groups;
  const shared = lead.rows.length>1;
  return `<div class="st-card st-${d.c}">
    ${head}
    <div class="st-lead ${shared?'shared':''}">
      <div class="st-lead-top"><span class="st-lead-tag">${shared ? `1st · shared by ${lead.rows.length}` : 'Leader'}</span><div class="st-lead-val">${fmt(lead.v)}<small>${d.unit||''}</small></div></div>
      ${shared
        ? `<div class="st-lead-many">${lead.rows.map(r=>`<span class="st-pchip">${renderAvatar(statPlayer(r.id), 22)}${esc(statPlayer(r.id).name)}${d.sub?` <small class="st-sub">${esc(d.sub(r))}</small>`:''}</span>`).join('')}</div>`
        : `<div class="st-lead-one">${renderAvatar(statPlayer(lead.rows[0].id), 40)}<div class="st-lead-who"><b>${esc(statPlayer(lead.rows[0].id).name)}</b>${d.sub?`<small class="st-sub">${esc(d.sub(lead.rows[0]))}</small>`:''}</div></div>`}
    </div>
    ${rest.length ? `<ol class="st-list">${rest.map(g=>`<li><span class="st-rk">${g.rk}${g.rows.length>1?'<small>=</small>':''}</span>
        <span class="st-nm ${g.rows.length>4?'many':''}">${(opts.maxNames && g.rows.length>opts.maxNames ? namesOf(g.rows.slice(0,opts.maxNames), d).concat(`+${g.rows.length-opts.maxNames} more`) : namesOf(g.rows, d)).join(', ')}</span><b>${fmt(g.v)}</b></li>`).join('')}</ol>` : ''}
  </div>`;
}
/* One record match on a single compact line; winner in blue. */
function recRow(m){
  const pa = statPlayer(m.a), pb = statPlayer(m.b);
  return `<div class="st-rec-row"><span class="${m.ga>m.gb?'win':''}">${esc(pa.name)}</span><span class="result-pill">${m.ga} – ${m.gb}</span><span class="${m.gb>m.ga?'win':''}">${esc(pb.name)}</span><small>${esc(m.stage)}</small></div>`;
}
function matchLine(m, label){
  const pa = statPlayer(m.a), pb = statPlayer(m.b);
  return `<div class="st-match">${label?`<span class="st-match-label">${label}</span>`:''}
    <div class="st-match-row"><span class="who right ${m.ga>m.gb?'win':''}">${esc(pa.name)}${renderAvatar(pa, 28)}</span><span class="result-pill">${m.ga} – ${m.gb}</span><span class="who ${m.gb>m.ga?'win':''}">${renderAvatar(pb, 28)}${esc(pb.name)}</span></div>
    <span class="st-match-stage">${esc(m.stage)}</span></div>`;
}
function statsSummary(t){
  const {matches, rows} = tournamentStats(t);
  if(!matches.length) return null;
  const goals = matches.reduce((s,m)=>s+m.ga+m.gb,0), draws = matches.filter(m=>m.ga===m.gb).length;
  // Every match that shares a record is kept.
  const margin = m => Math.abs(m.ga-m.gb), total = m => m.ga+m.gb;
  const maxMargin = Math.max(...matches.map(margin)), maxGoals = Math.max(...matches.map(total));
  const biggestAll = matches.filter(m=>margin(m)===maxMargin).sort((x,y)=>total(y)-total(x));
  const highestAll = matches.filter(m=>total(m)===maxGoals).sort((x,y)=>margin(y)-margin(x));
  const biggest = biggestAll[0], highest = highestAll[0];
  const defs = STAT_DEFS(rows);
  const unbeaten = rows.filter(r=>r.p>=defs.min && r.l===0).sort((a,b)=>b.p-a.p || b.w-a.w);
  return {matches, rows, goals, draws, biggest, highest, biggestAll, highestAll, maxMargin, maxGoals, defs, unbeaten};
}
function statNum(icon, c, label, value, sub){ return `<div class="st-num">${statIco(icon, c)}<div><span>${label}</span><b>${value}</b>${sub?`<small>${sub}</small>`:''}</div></div>` }
function renderStatsTab(t){
  const S = statsSummary(t);
  if(!S) return `<div class="card empty"><div class="empty-title">No stats yet</div><div class="text-sm">Stats appear here as soon as the first result is entered.</div></div>`;
  const {matches, rows, goals, draws, biggestAll, highestAll, maxMargin, maxGoals, defs, unbeaten} = S;
  const shareNote = n => n>1 ? ` · shared by ${n} matches` : '';
  return `
  <section class="st-wrap" aria-label="Tournament stats">
    <div class="h2h-top"><span class="page-sub">Built from every result entered in this tournament</span><button type="button" class="export-btn" onclick="exportStatsSheet('${t.id}')">${ICON_DL} Export stats</button></div>
    ${isFriendly(t) ? frStatsHTML(t) : ''}
    <div class="st-nums">
      ${statNum('matches','blue','Matches played', matches.length)}
      ${statNum('goals','green','Goals scored', goals)}
      ${statNum('avg','purple','Goals per match', (Math.round(goals/matches.length*10)/10).toFixed(1))}
      ${statNum('draw','slate','Draws', draws, `${Math.round(draws/matches.length*100)}% of matches`)}
    </div>
    <div class="st-grid st-grid-3">${defs.list.map(d=>statCard(d, rows, {maxPos:5, maxNames:6})).join('')}</div>
    <div class="st-grid st-grid-2">
      <div class="st-card"><div class="st-head">${statIco('bolt','gold')}<div><b>Match records</b></div></div>
        <div class="st-rec-group"><span class="st-match-label">Biggest win · ${maxMargin} goal margin${shareNote(biggestAll.length)}</span><div class="st-rec-list">${biggestAll.map(recRow).join('')}</div></div>
        <div class="st-rec-group"><span class="st-match-label">Highest-scoring match · ${maxGoals} goals${shareNote(highestAll.length)}</span><div class="st-rec-list">${highestAll.map(recRow).join('')}</div></div>
      </div>
      <div class="st-card"><div class="st-head">${statIco('unbeaten','green')}<div><b>Still unbeaten</b><span>${defs.minNote || 'No defeats so far'}</span></div></div>
        ${unbeaten.length ? `<ol class="st-list">${unbeaten.map(r=>`<li><span class="st-avs">${renderAvatar(statPlayer(r.id), 22)}</span><span class="st-nm">${esc(statPlayer(r.id).name)}</span><span class="st-wdl">${r.w}W ${r.d}D</span></li>`).join('')}</ol>` : '<div class="st-empty">Everyone has lost at least once.</div>'}
      </div>
    </div>
  </section>`;
}
/* Stats export: one 5:4 page (1500 × 1200). */
function exportStatsSheet(tid){
  if(!isAdmin()){ toast('Only organisers can export', true); return }
  const t = STORE.tournaments.find(x=>x.id===tid); if(!t) return;
  const S = statsSummary(t); if(!S){ toast('No stats to export yet', true); return }
  const {matches, rows, goals, draws, biggestAll, highestAll, maxMargin, maxGoals, defs, unbeaten} = S;
  // Record tiles: score in a centred column so every row lines up.
  const recs = (list, label) => `<div class="x169-rec xrec"><span>${label}${list.length>1?` · ${list.length} matches`:''}</span>${list.slice(0,2).map(m=>`<div class="xrec-row"><b class="a ${m.ga>m.gb?'w':''}">${esc(statPlayer(m.a).name)}</b><i>${m.ga}–${m.gb}</i><b class="b ${m.gb>m.ga?'w':''}">${esc(statPlayer(m.b).name)}</b></div>`).join('')}<small>${list.length>2 ? `+${list.length-2} more` : list.length===1 ? esc(list[0].stage) : '&nbsp;'}</small></div>`;
  const rec = (m, label) => `<div class="x169-rec"><span>${label}</span><b>${esc(statPlayer(m.a).name)} <i>${m.ga}–${m.gb}</i> ${esc(statPlayer(m.b).name)}</b><small>${esc(m.stage)}</small></div>`;
  const page = `<div class="x54 x54-stats">
    ${sheetHeader(t, t.name, `Tournament stats · ${matches.length} matches · ${fmtDate(new Date())}`)}
    <div class="x169-strip">
      ${statNum('matches','blue','Matches played', matches.length)}
      ${statNum('goals','green','Goals scored', goals)}
      ${statNum('avg','purple','Goals per match', (Math.round(goals/matches.length*10)/10).toFixed(1))}
      ${statNum('draw','slate','Draws', draws, `${Math.round(draws/matches.length*100)}% of matches`)}
    </div>
    <div class="x169-strip">
      ${recs(biggestAll, `Biggest win · ${maxMargin} goal margin`)}
      ${recs(highestAll, `Highest-scoring · ${maxGoals} goals`)}
      <div class="x169-rec xrec"><span>Still unbeaten</span><b class="xrec-unb">${unbeaten.length ? unbeaten.map(r=>esc(statPlayer(r.id).name)).join(', ') : 'Nobody'}</b><small>&nbsp;</small></div>
    </div>
    <div class="x169-grid">${defs.list.map(d=>statCard(d, rows, {maxPos:4, maxNames:10})).join('')}</div>
    ${sheetFoot()}
  </div>`;
  return renderSheets([page], X54.w, `${slug(t.name)}_stats`);
}

function editFixtureScore(tid, fid, pre){
  if(completedLocked(STORE.tournaments.find(x=>x.id===tid))){ unlockCompleted(tid, ()=>{ rerender(); setTimeout(()=>editFixtureScore(tid, fid), 260) }); return }
  if(!isAdmin()){ toast('Admin access required', true); return }
  const t = STORE.tournaments.find(x=>x.id===tid);
  if(groupLocked(t)){ toast('Group stage results are locked (30 minutes after the deadline)', true); return }
  const f = (t.fixtures||[]).find(x=>x.id===fid);
  if(!f) return;
  const p1 = STORE.players.find(x=>x.id===f.team1)||{name:'Unknown player'}, p2 = STORE.players.find(x=>x.id===f.team2)||{name:'Unknown player'};
  const saved = fxDone(f) && !f.autoDraw;
  openModal(`
    <div class="modal-head"><div class="modal-title">${saved ? 'Edit result · ' : ''}${fixtureStage(t,f)}</div><button class="btn btn-ghost btn-icon" onclick="closeModal()" aria-label="Close">${ICON_X}</button></div>
    <div class="modal-body">
      <div class="score-entry">
        <div class="score-side">${renderAvatar(p1, 48)}<div class="score-name">${esc(p1.name)}</div><input class="form-input score-input" type="number" inputmode="numeric" id="fs_score1" value="${pre ? pre[0] ?? '' : hasScore(f.score1)?f.score1:''}" min="0" max="99" aria-label="${esc(p1.name)} goals"></div>
        <div class="score-vs">VS</div>
        <div class="score-side">${renderAvatar(p2, 48)}<div class="score-name">${esc(p2.name)}</div><input class="form-input score-input" type="number" inputmode="numeric" id="fs_score2" value="${pre ? pre[1] ?? '' : hasScore(f.score2)?f.score2:''}" min="0" max="99" aria-label="${esc(p2.name)} goals"></div>
      </div>
      ${saved ? `<p class="edit-note">${ic('square-pen',16)}<span>Saved result: <b>${f.score1}–${f.score2}</b>. Type the correct score and tap Save change.</span></p>` : ''}
    </div>
    <div class="modal-foot">
      ${saved ? `<button class="btn btn-ghost" style="margin-right:auto;color:var(--danger)" onclick="clearFixtureResult('${tid}','${fid}')">Clear result</button>
        <button type="button" class="btn btn-secondary" onclick="closeModal()">Cancel</button>
        <button type="button" class="btn btn-primary" onclick="confirmFixtureEdit('${tid}','${fid}')">${ic('check',16)}Save change</button>` : autoFootHTML()}
    </div>`);
  // A new score saves as you type; changing a saved score waits for Save change and a confirmation.
  if(saved) enterSaves(()=>confirmFixtureEdit(tid, fid));
  else {
    autoSave(()=>saveFixtureScore(tid, fid, false, true), 'input', 900);
    enterSaves(()=>{ AUTO.fn = null; clearTimeout(AUTO.timer); saveFixtureScore(tid, fid) });
  }
  setTimeout(()=>{ const a = document.getElementById('fs_score1'); a?.focus(); a?.select() }, 50);
}
/* ---------- Autosave in windows ----------
   Changes in the open window save a moment after typing stops; Done (or closing) saves anything still pending.
   fn returns true when saved, or a short message when there is nothing valid to save yet. */
const AUTO = {timer:null, fn:null};
function autoFootHTML(lead=''){
  return `${lead}<span class="auto-status" id="autoStatus" role="status" aria-live="polite">Changes save automatically</span><button type="button" class="btn btn-primary" onclick="closeModal()">Done</button>`;
}
function autoSave(fn, events='input change', delay=700){
  const m = document.querySelector('#modal .modal'); if(!m) return;
  AUTO.fn = fn; clearTimeout(AUTO.timer); AUTO.timer = null;
  const run = () => { AUTO.timer = null; let r; try{ r = fn() }catch(e){ console.warn(e); r = 'Could not save. Check your connection.' } autoStatus(r) };
  const kick = () => { clearTimeout(AUTO.timer); autoStatus('…'); AUTO.timer = setTimeout(run, delay) };
  events.split(' ').forEach(ev=>m.addEventListener(ev, kick));
}
function autoStatus(r){
  const el = document.getElementById('autoStatus'); if(!el) return;
  el.classList.toggle('ok', r===true); el.classList.toggle('wait', typeof r==='string' && r!=='…');
  el.textContent = r===true ? 'Saved' : r==='…' ? 'Saving…' : (r || 'Not saved');
}
function flushAutoSave(){ if(AUTO.timer){ clearTimeout(AUTO.timer); AUTO.timer = null; try{ AUTO.fn && AUTO.fn() }catch(e){ console.warn(e) } } AUTO.fn = null }
/* Pressing Enter in a modal's inputs runs its Save action. */
function enterSaves(fn){
  const m = document.querySelector('#modal .modal'); if(!m) return;
  m.addEventListener('keydown', e=>{
    if(e.key!=='Enter' || e.isComposing || e.shiftKey) return;
    if(!(e.target instanceof HTMLInputElement)) return;
    e.preventDefault(); fn();
  });
}
const ICON_CLEAR = ic('x',15);
async function clearFixtureResult(tid, fid){
  if(completedLocked(STORE.tournaments.find(x=>x.id===tid))){ if(!(await unlockCompleted(tid, ()=>{}))) return; await new Promise(r=>setTimeout(r, 260)) }
  if(!isAdmin()){ toast('Admin access required', true); return }
  const t = STORE.tournaments.find(x=>x.id===tid), f = t?.fixtures?.find(x=>x.id===fid); if(!f) return;
  const ok = await confirmDialog('Clear result', `Clear the ${f.score1}–${f.score2} result of ${playerName(f.team1)} vs ${playerName(f.team2)}? The match goes back to pending and the standings update.`, 'Clear result');
  if(!ok) return;
  saveFixtureScore(tid, fid, true);
}

function readScore(id){ const v = document.getElementById(id)?.value; if(v===undefined || v==='') return null; const n = parseInt(v,10); return Number.isFinite(n) && n>=0 ? n : NaN }

/* Changing a saved score: check the new score, ask to confirm (old → new), then save. */
async function confirmFixtureEdit(tid, fid){
  const s1 = readScore('fs_score1'), s2 = readScore('fs_score2');
  if(s1===null || s2===null || Number.isNaN(s1) || Number.isNaN(s2)){ toast('Enter both scores as whole numbers (0 or more)', true); return }
  const t = STORE.tournaments.find(x=>x.id===tid), f = t?.fixtures?.find(x=>x.id===fid); if(!f) return;
  if(f.score1===s1 && f.score2===s2){ closeModal(); toast('No change: the score is the same'); return }
  const ok = await confirmHTML('Change this result?', scoreChangeHTML([{p1:playerName(f.team1), p2:playerName(f.team2), from:`${f.score1}–${f.score2}`, to:`${s1}–${s2}`}]), 'Yes, change it');
  if(!ok){ editFixtureScore(tid, fid, [s1, s2]); return }
  setFixtureScore(tid, fid, s1, s2, 'Result changed · Standings updated');
}
function setFixtureScore(tid, fid, s1, s2, msg){
  const {all, t} = getT(tid);
  if(groupLocked(t)){ toast('Group stage results are locked (30 minutes after the deadline)', true); rerender(); return false }
  const f = t.fixtures.find(x=>x.id===fid); if(!f) return false;
  if(f.forfeit){ toast('This match is a forfeit. Undo the forfeit in the Players tab to change it.', true); return false }
  delete f.autoDraw;
  if(f.score1!==s1 || f.score2!==s2 || !f.scoredAt) f.scoredAt = new Date().toISOString();
  f.score1 = s1; f.score2 = s2;
  t.resultsAt = new Date().toISOString();
  DB.set('tournaments', all);
  rerender();
  if(msg) toast(msg);
  return true;
}
function saveFixtureScore(tid, fid, clear=false, auto=false){
  if(auto){ const s1 = readScore('fs_score1'), s2 = readScore('fs_score2');
    if(s1===null || s2===null) return 'Enter both scores to save';
    if(Number.isNaN(s1) || Number.isNaN(s2)) return 'Scores must be whole numbers';
    const f0 = STORE.tournaments.find(x=>x.id===tid)?.fixtures?.find(x=>x.id===fid);
    if(f0 && f0.score1===s1 && f0.score2===s2 && !f0.autoDraw) return true }
  if(clear || !auto) AUTO.fn = null;
  const {all, t} = getT(tid);
  if(groupLocked(t)){ closeModal(); toast('Group stage results are locked (30 minutes after the deadline)', true); rerender(); return }
  const f = t.fixtures.find(x=>x.id===fid);
  if(f.forfeit){ closeModal(); toast('This match is a forfeit. Undo the forfeit in the Players tab to change it.', true); return }
  delete f.autoDraw;   // an organiser's score replaces an automatic 0-0
  if(clear){ f.score1 = null; f.score2 = null; delete f.scoredAt }
  else {
    const s1 = readScore('fs_score1'), s2 = readScore('fs_score2');
    if(s1===null || s2===null || Number.isNaN(s1) || Number.isNaN(s2)){ toast('Enter both scores as whole numbers (0 or more)', true); return }
    if(f.score1!==s1 || f.score2!==s2 || !f.scoredAt) f.scoredAt = new Date().toISOString();
    f.score1 = s1; f.score2 = s2;
  }
  t.resultsAt = new Date().toISOString();
  DB.set('tournaments', all);
  if(auto){ rerender(); return true }
  closeModal();
  rerender();
  toast(clear ? 'Result cleared' : 'Score saved · Standings updated');
}

function processDeadline(tid){
  if(!isAdmin()) return;
  const t0 = STORE.tournaments.find(x=>x.id===tid);
  if(!t0 || t0.status!=='active' || !t0.groupDeadline || t0.deadlineProcessed || !(t0.fixtures||[]).length) return;
  if(!(deadlineMsOf(t0.groupDeadline) <= Date.now())) return;
  const {all, t} = getT(tid);
  let n = 0;
  const now = new Date().toISOString();
  t.fixtures.forEach(f=>{ if((t.format==='league' || f.group) && (!hasScore(f.score1) || !hasScore(f.score2))){ f.score1 = 0; f.score2 = 0; f.autoDraw = true; f.scoredAt = now; n++ } });
  t.deadlineProcessed = true;
  if(n) t.resultsAt = now;
  DB.set('tournaments', all);
  if(n) toast(`Deadline passed · ${n} unplayed match${n>1?'es':''} recorded as 0-0 (no points)`);
}

/* =========================
   KNOCKOUT
   ========================= */
async function drawKnockout(tid){
  if(!isAdmin()) return;
  const t0 = STORE.tournaments.find(x=>x.id===tid);
  const left = (t0.fixtures||[]).filter(f=>!hasScore(f.score1)||!hasScore(f.score2)).length;
  if(left){
    const ok = await confirmDialog('Draw knockout bracket', `${left} group match${left>1?'es are':' is'} still unplayed. Draw the bracket from the current standings anyway?`, 'Draw bracket');
    if(!ok) return;
  } else if(t0.knockoutDrawn){
    const ok = await confirmDialog('Redraw knockout bracket', 'Redraw the bracket from the final group standings? Knockout scores entered so far will be cleared.', 'Redraw bracket');
    if(!ok) return;
  }
  const {all, t} = getT(tid);
  let q = getQualifiers(t);
  if(q.length < 2){ toast('At least 2 qualifiers are needed for a bracket', true); return }
  if(t.seeding==='random') q = shuffle(q);
  else q.sort((a,b)=> a.pos-b.pos || b.points-a.points || (b.gf-b.ga)-(a.gf-a.ga) || b.gf-a.gf);
  t.knockoutBracket = buildBracket(q.map(x=>({playerId:x.playerId, tag:`${x.group}${x.pos}`, group:x.group, pos:x.pos})));
  ensureThirdMatch(t);
  t.knockoutDrawn = true;
  DB.set('tournaments', all);
  rerender();
  const groupOf = {}; q.forEach(x=>groupOf[x.playerId]=x.group);
  const clashes = t.knockoutBracket[0].filter(m=>m.team1 && m.team2 && groupOf[m.team1]===groupOf[m.team2]).length;
  toast(clashes ? `Bracket drawn · ${clashes} same-group tie${clashes>1?'s':''} could not be avoided with ${t.groupData.length} group${t.groupData.length>1?'s':''}` : 'Knockout bracket drawn · no first-round tie pairs players from the same group', !!clashes);
}

function renderKnockoutTab(t, admin, canEditScores){
  if(t.format==='group_knockout' && !t.knockoutDrawn){
    if(!t.groupsDrawn) return `<div class="card empty"><div class="empty-title">Group stage first</div><div class="text-sm">${admin?'Start the tournament to draw groups. The bracket is drawn after the group stage.':'The bracket appears after the group stage.'}</div></div>`;
    const left = (t.fixtures||[]).filter(f=>!hasScore(f.score1)||!hasScore(f.score2)).length;
    return `<div class="card empty">
      <div class="trophy-disc" style="margin:0 auto 14px;width:80px;height:80px">${ICON.cup}</div>
      <div class="empty-title">Knockout bracket not drawn</div>
      <div class="text-sm">${left ? `${left} group match${left>1?'es':''} still to play.` : 'Group stage complete.'} Top ${t.qualifyPerGroup} from each group go through${admin?'':'; the organisers draw the bracket next'}.</div>
      ${admin && canEditScores ? `<button type="button" class="btn btn-primary mt-16" onclick="drawKnockout('${t.id}')">Draw knockout bracket</button>`:''}
    </div>`;
  }
  if(t.format==='single_elimination' && !t.knockoutDrawn){
    return `<div class="card empty"><div class="empty-title">Bracket not drawn</div><div class="text-sm">${admin?'Press Start tournament above to draw the bracket.':'The bracket appears once the tournament starts.'}</div></div>`;
  }
  const rounds = t.knockoutBracket || [];
  const final = rounds.at(-1)?.[0];
  const nameFn = id => playerName(id);
  return `
    <section id="bracketExport" class="export-container" aria-label="Knockout bracket" style="display:flex;flex-direction:column;gap:16px">
      <div class="export-header"><div class="export-title">${esc(t.name)} · Knockout</div><div class="export-subtitle">${koFmtLabel(t)}</div></div>
      <div class="ko-bar no-export">
        <div class="segmented ko-view-switch" role="group" aria-label="Knockout view">
          ${[['bracket','Bracket'],['cards','<span class="ko-x-long">Match cards</span><span class="ko-x-short">Cards</span>']].map(([v,l])=>`<button type="button" class="seg ${koView()===v?'active':''}" aria-pressed="${koView()===v}" onclick="setKoView('${v}')">${l}</button>`).join('')}
        </div>
      </div>
      ${admin && scoreTabAvailable(t) && !isFriendly(t) ? `<button type="button" class="qs-jump no-export" onclick="qsStage='ko'; qsFilter='todo'; switchTab('tab-scores')">${ic('square-pen',18)}<span><b>Enter knockout scores</b><small>Every tie waiting for a result on one page</small></span>${ic('arrow-right',18)}</button>` : ''}
      ${isFriendly(t) ? frLegendHTML(t) : ''}
      ${koView()==='cards' ? koCardsHTML(t, admin) : (setTimeout(scrollKoCurrent, 0), bracketHTML(t, admin))}
      <div class="round-export-section no-export">
        <div class="round-export-title">Export</div>
        <div class="ko-exports">
          <button type="button" class="btn btn-primary ko-export" onclick="exportAsJPEG('bracketExport','${slug(t.name)}_bracket')">${ICON_DL} Full bracket</button>
          ${isFriendly(t) && t.status==='completed' ? `<button type="button" class="btn btn-primary ko-export" onclick="exportFriendlyPoster('${t.id}')">${ICON_DL} Result poster</button>` : ''}
          ${rounds.map((round,ri)=>`<button type="button" class="btn-soft" onclick="exportRoundAsJPEG('${t.id}',${ri})">${esc(roundTitle(round, ri).replace('Final & 3rd Place','Final & 3rd'))}</button>`
            + (round.some(isThirdMatch) ? `<button type="button" class="btn-soft" onclick="exportRoundAsJPEG('${t.id}',${ri},'final')">Final</button><button type="button" class="btn-soft" onclick="exportRoundAsJPEG('${t.id}',${ri},'third')">3rd Place</button>` : '')).join('')}
        </div>
        ${admin && t.format==='group_knockout' && t.status==='active' ? `<button type="button" class="btn btn-ghost ko-redraw" onclick="drawKnockout('${t.id}')">Redraw bracket</button>`:''}
      </div>
    </section>`;
}

/* Knockout view: the bracket, or each round as a grid of match cards (remembered per browser). */
function koView(){ try{ return localStorage.getItem('mg-ko-view') || (matchMedia('(max-width: 700px)').matches ? 'cards' : 'bracket') }catch{ return 'bracket' } }
function setKoView(v){ try{ localStorage.setItem('mg-ko-view', v) }catch{} rerender() }
/* Round picker for the match cards: All, RO16, QF, SF, Final. Opens on All. */
let koRoundPick = {}, koScrolled = false;
/* Bracket view: bring the round being played into view once, when the tab opens. */
function scrollKoCurrent(){
  if(koScrolled) return;
  const b = document.querySelector('#main .bracket'), r = b && b.querySelector('.bracket-round.is-current');
  if(!b || !r) return;
  koScrolled = true;
  b.scrollLeft = Math.max(0, b.scrollLeft + r.getBoundingClientRect().left - b.getBoundingClientRect().left - 8);
}
function setKoRound(tid, v){ koRoundPick[tid] = v; rerender() }
/* Final-round summary: champion on top, then runner-up, 3rd and 4th as they are decided. */
function koPodiumHTML(t){
  if(frMode(t)==='vs') return '';
  const pl = isFriendly(t) && t.status==='completed' && t.champion ? {champion:t.champion, runner_up:t.runnerUp, third:t.thirdPlace, fourth:t.fourthPlace} : decidedPlacings(t) || resultPlacings(t);
  if(!pl || (!pl.champion && !pl.third)) return '';
  // Friendlies: each player's team under the name.
  const team = pid => isFriendly(t) && pid && frTeamOf(t, pid)>=0 ? `<span class="kp-tm">${frMark(t, frTeamOf(t, pid))}${esc(frTeamName(t, frTeamOf(t, pid)))}</span>` : '';
  const step = (k, medal, label) => `<div class="kp2 kp2-${k}">${medal}<b>${pl[k] ? esc(playerName(pl[k])) : 'TBD'}</b>${team(pl[k])}<small>${label}</small></div>`;
  return `<div class="ko-podium2" aria-label="Top three">
    ${step('runner_up', medalHTML('silver','2',28), 'Runner-up')}
    ${step('champion', `<span class="kp2-cup">${ic('trophy',18)}</span>`, 'Champion')}
    ${(thirdMatchOf(t) || pl.third) ? step('third', medalHTML('bronze','3',28), '3rd place') : '<div class="kp2 kp2-empty"></div>'}
  </div>`;
}
/* Extra class for the last round's matches: gold for the Final, bronze for the 3rd place match. */
const koLastCls = (t, m, ri) => ri===(t.knockoutBracket||[]).length-1 && frMode(t)!=='vs' ? (isThirdMatch(m) ? 'final is-third' : 'final is-final') : '';
function koCardsHTML(t, admin){
  const rounds = t.knockoutBracket || [], dls = t.rules?.roundDeadlines || {};
  const final = rounds.at(-1)?.[0];
  // Opens on the round being played now (the first with an undecided tie); after the final, on All.
  // The last round's 3rd place match has its own choice ('third'); the last round's index then shows the Final only.
  const third = thirdMatchOf(t), last = rounds.length-1;
  const open = m => m && !m.isBye && m.team1 && m.team2 && !m.winner;
  if(koRoundPick[t.id]===undefined){ const cur = rounds.findIndex(r=>r.some(open)); koRoundPick[t.id] = cur<0 ? '*' : cur===last && third && !open(rounds[last][0]) && open(third) ? 'third' : cur }
  const pick = (koRoundPick[t.id]==='third' && third) || rounds[koRoundPick[t.id]] ? koRoundPick[t.id] : '*';
  const seg = (v, label, title) => `<button type="button" class="seg ${pick===v?'active':''}" aria-pressed="${pick===v}" title="${esc(title)}" onclick="setKoRound('${t.id}',${typeof v==='number'?v:`'${v}'`})">${esc(label)}</button>`;
  const picker = rounds.length>1 ? `<div class="segmented ko-round-pick" role="group" aria-label="Choose round">
      ${seg('*', 'All', 'All rounds')}
      ${rounds.map((r,ri)=>(ri===last && third ? seg('third', '3rd', '3rd place match') : '') + seg(ri, koRoundShort(r[0]?.round) || 'Round '+(ri+1), r[0]?.round||'')).join('')}
    </div>` : '';
  return picker + `<div class="ko-cards">${rounds.map((round, ri)=>{
    if(pick!=='*' && pick!==ri && !(pick==='third' && ri===last)) return '';
    const only = ri===last && third ? (pick==='third' ? 'third' : pick===ri ? 'final' : null) : null;
    const ties = roundPart(round, only).filter(m=>!m.isBye || m.team1 || m.team2);
    const real = ties.filter(m=>!m.isBye), decided = real.filter(m=>m.winner).length;
    const dl = dls[round[0]?.round];
    return `<section class="ko-round" aria-label="${esc(round[0]?.round||'Round '+(ri+1))}">
      <div class="ko-round-h">
        <h3>${esc(only==='third' ? '3rd Place Match' : only==='final' ? 'Final' : roundTitle(round, ri))}</h3>
        <span class="ko-round-meta">${real.length ? `${decided}/${real.length} decided` : 'Waiting for the previous round'}${dl ? ` · <b>Deadline ${fmtShort(dl)}</b>` : ''}</span>
      </div>
      <div class="ko-grid ${ties.length===1?'one':''}">${ties.map(m=>{
        const legs = koLegs(t, m), played = legs.filter(l=>hasScore(l[0]) && hasScore(l[1])).length;
        const st = m.isBye ? ['bye','Bye'] : m.winner ? ['done','Full time'] : !m.team1 || !m.team2 ? ['tbd','Waiting'] : played ? ['live', `${played}/${legs.length} played`] : ['todo','Not played'];
        return `<div class="ko-card bracket-match ${st[0]} ${koLastCls(t, m, ri)}">
          <div class="ko-card-h">${ri===rounds.length-1 && rounds.length>1 ? (isThirdMatch(m) ? medalHTML('bronze','3',22) : `<span class="ko-cup">${ICON.cup}</span>`) : ''}<b class="ko-code">${esc(isThirdMatch(m) ? '3rd Place Match' : koCode(t, m))}</b>${koTag(m) ? `<span class="ko-tag">${esc(koTag(m))}</span>` : ''}<span class="ko-st ${st[0]}">${st[1]}</span></div>
          ${koFaceoff(t, m, ri)}
          ${admin && t.status==='active' && !m.isBye && m.team1 && m.team2 ? (scoreTabAvailable(t) ? `<button type="button" class="btn btn-sm" onclick="qsStage='ko'; qsFilter='${m.winner?'done':'todo'}'; switchTab('tab-scores')">${ic('square-pen',14)} ${m.winner?'Change in Enter scores':'Enter in Enter scores'}</button>` : `<button type="button" class="btn btn-sm" onclick="openKnockoutMatchModal('${t.id}',${ri},'${m.id}')">${m.winner?'Edit result':'Enter result'}</button>`):''}
        </div>`}).join('')}</div>
      ${ri===last && only!=='third' ? koPodiumHTML(t) : ''}
    </section>`}).join('')}</div>`;
}

/* Knockout tab card body: the two players face each other, the main score in the middle,
   and one equal tile per leg/game, then the tie-breaker and penalties when they were needed. */
function koFaceoff(t, m, ri){
  const fmt = koFmt(t, m), r = koResult(t, m), legs = koLegs(t, m);
  const labels = r.legacy ? [] : koFieldLabels(fmt);
  const last = ri===(t.knockoutBracket||[]).length-1, third = isThirdMatch(m);
  const wonLbl = last && !third ? 'Champion' : last && third ? '3rd place' : 'Through';
  const side = i => {
    const id = i===0 ? m.team1 : m.team2, p = id && STORE.players.find(x=>x.id===id);
    const win = !!(m.winner && m.winner===id), lose = !!(m.winner && id && m.winner!==id);
    const av = id ? renderAvatar(p || {name: playerName(id)}, 52) : `<span class="kf-av-tbd">?</span>`;
    return `<div class="kf-side ${win?'win':''} ${lose?'lose':''} ${!id?'tbd':''}">
      <span class="kf-av">${av}${win ? `<i class="kf-tick">${ic('check',12)}</i>` : ''}</span>
      <b class="kf-name">${id ? frDot(t, id) + esc(playerName(id)) : (m.isBye ? 'Bye' : 'TBD')}</b>
      ${win ? `<span class="kf-won">${wonLbl}</span>` : ''}
    </div>`;
  };
  const both = l => l && hasScore(l[0]) && hasScore(l[1]);
  let mid;
  if(m.isBye) mid = `<div class="kf-mid"><span class="kf-vs">Bye</span></div>`;
  else if(r.total) mid = `<div class="kf-mid ${r.level?'level':''}"><span class="kf-score"><em class="${r.total[0]>r.total[1]?'hi':''}">${r.total[0]}</em><i>–</i><em class="${r.total[1]>r.total[0]?'hi':''}">${r.total[1]}</em></span><small>${fmt==='2leg' ? 'Aggregate' : fmt==='bo3' ? 'Games won' : 'Full time'}</small></div>`;
  else mid = `<div class="kf-mid"><span class="kf-vs">VS</span></div>`;
  const tile = (label, l, cls='') => {
    const ok = both(l);
    return `<div class="kf-tile ${cls} ${ok?'':'empty'}"><small>${label}</small><span>${ok ? `<em class="${l[0]>l[1]?'hi':''}">${l[0]}</em> – <em class="${l[1]>l[0]?'hi':''}">${l[1]}</em>` : '—'}</span></div>`;
  };
  const tiles = [];
  if(labels.length>1 && !m.isBye && m.team1 && m.team2){
    labels.forEach((lb, i)=>{ if(fmt==='bo3' && i===2 && !both(legs[2]) && r.complete) return; tiles.push(tile(lb, legs[i])) });
  }
  const tb = m.tb ? [m.tb.a, m.tb.b] : null, pp = m.pens ? [m.pens.a, m.pens.b] : null;
  if(both(tb) || (r.needTb && !r.winner)) tiles.push(tile('Tie-breaker', tb, 'gold' + (r.byTb ? ' decider' : '')));
  if(both(pp)) tiles.push(tile('Penalties', pp, 'gold' + (r.byPens ? ' decider' : '')));
  const strip = tiles.length ? `<div class="kf-tiles" style="grid-template-columns:repeat(${tiles.length},minmax(0,1fr))">${tiles.join('')}</div>` : '';
  const how = r.byTb ? `Decided by the tie-breaker` : r.byPens ? `Decided on penalties` : '';
  return `<div class="kf">${side(0)}${mid}${side(1)}</div>${strip}${how ? `<p class="kf-how">${ic('scale',14)}${how}</p>` : ''}`;
}

function koMatchBody(t, m, nameFn){
  const fmt = koFmt(t, m), r = koResult(t, m), legs = koLegs(t, m);
  const ok = v => v && hasScore(v[0]) && hasScore(v[1]);
  const tbv = m.tb && ok([m.tb.a, m.tb.b]) ? [m.tb.a, m.tb.b] : null;
  const pp = m.pens && ok([m.pens.a, m.pens.b]) ? [m.pens.a, m.pens.b] : null;
  // Leg / game columns, then TB and P (penalties) as extra columns when they were played.
  const labels = r.legacy ? [] : [...koLegLabels(fmt), ...(tbv ? ['TB'] : []), ...(pp ? ['P'] : [])];
  const cells = r.legacy ? [] : [...legs.slice(0, koLegLabels(fmt).length), ...(tbv ? [tbv] : []), ...(pp ? [pp] : [])];
  const multi = labels.length>0;
  // The total shows the deciding score in brackets: 6 (3).
  const dec = r.byPens && pp ? pp : r.byTb && tbv ? tbv : null;
  const totW = dec ? 58 : 34;
  const cols = `minmax(0,1fr) ${labels.map(()=>'24px').join(' ')} ${totW}px`;
  const name = id => id ? esc(nameFn(id)) : (m.isBye ? 'Bye' : 'TBD');
  const row = side => {
    const id = side===0 ? m.team1 : m.team2;
    const dot = frDot(t, id);
    const cs = multi ? cells.map((l, i)=>{
      const v = l[side], o = l[1-side], x = labels[i]==='TB' || labels[i]==='P';
      return `<span class="km-cell ${x?'km-xc':''} ${hasScore(v)&&hasScore(o)&&v>o?'won':''}">${hasScore(v)?v:'·'}</span>`;
    }).join('') : '';
    const tot = m.isBye ? '' : (r.total ? `${r.total[side]}${dec ? `<small class="km-dec ${dec[side]>dec[1-side]?'won':''}">(${dec[side]})</small>` : ''}` : '–');
    return `<div class="km-row bracket-team ${m.winner && m.winner===id?'winner':''} ${!id?'tbd':''}" style="grid-template-columns:${multi?cols:`minmax(0,1fr) ${totW}px`}"><span class="km-name">${dot}${name(id)}</span>${cs}<span class="km-total">${tot}</span></div>`;
  };
  const head = multi && !m.isBye ? `<div class="km-row km-head" style="grid-template-columns:${cols}"><span></span>${labels.map(l=>`<span class="${l==='TB'||l==='P'?'km-xh':''}">${l}</span>`).join('')}<span>${koTotalLabel(fmt)}</span></div>` : '';
  let note = '';
  // Older saves without leg columns still get a line saying how the tie was decided.
  if(r.legacy && r.byTb && tbv) note = `<div class="km-note">${name(r.winner===0?m.team1:m.team2)} won the tie-breaker ${Math.max(...tbv)}–${Math.min(...tbv)}</div>`;
  else if(r.legacy && r.byPens && pp) note = `<div class="km-note">${name(r.winner===0?m.team1:m.team2)} won ${Math.max(...pp)}–${Math.min(...pp)} on penalties</div>`;
  return head + row(0) + row(1) + note;
}

/* Saved knockout scores that the typed ones would change (or clear): [{label, from, to}]. */
function koChanges(t, m, vals){
  const fmt = koFmt(t, m), labels = koFieldLabels(fmt), saved = koLegs(t, m), out = [];
  const pair = x => x && hasScore(x[0]) && hasScore(x[1]) ? `${x[0]}–${x[1]}` : '';
  saved.forEach((x, i)=>{ const was = pair(x), now = pair(vals.legs[i]); if(was && was!==now) out.push({label: fmt==='single' ? '' : labels[i], from: was, to: now || 'cleared'}) });
  const tbWas = m.tb ? pair([m.tb.a, m.tb.b]) : '', tbNow = pair(vals.tb);
  if(tbWas && tbWas!==tbNow) out.push({label:'Tie-breaker', from: tbWas, to: tbNow || 'cleared'});
  const pWas = m.pens ? pair([m.pens.a, m.pens.b]) : '', pNow = pair(vals.pens);
  if(pWas && pWas!==pNow) out.push({label:'Penalties', from: pWas, to: pNow || 'cleared'});
  return out;
}
const koHasSaved = (t, m) => !!m.winner || koLegs(t, m).some(l=>hasScore(l[0]) && hasScore(l[1])) || !!m.tb || !!m.pens;
/* Save a knockout tie; if it changes scores that were already saved, confirm first (old → new). */
async function confirmKoSave(tid, ri, mid, px){
  const t = STORE.tournaments.find(x=>x.id===tid), m = t?.knockoutBracket?.[ri]?.find(x=>x.id===mid);
  if(!m){ toast('This tie is no longer in the bracket. Refresh and try again.', true); return }
  const vals = koReadInputs(koFmt(t, m), px);
  const ch = koChanges(t, m, vals);
  if(ch.length){
    const ok = await confirmHTML('Change this result?', scoreChangeHTML(ch.map(c=>({...c, p1:playerName(m.team1), p2:playerName(m.team2)}))), 'Yes, change it');
    if(!ok){ if(px==='km') openKnockoutMatchModal(tid, ri, mid); return }
  }
  saveKnockoutMatch(tid, ri, mid, false, false, px, vals);
}
function koFieldLabels(fmt){ return fmt==='bo3' ? ['Game 1','Game 2','Game 3'] : fmt==='2leg' ? ['Leg 1','Leg 2'] : ['Score'] }

function openKnockoutMatchModal(tid, roundIdx, matchId){
  if(!isAdmin()){ toast('Admin access required', true); return }
  const t = STORE.tournaments.find(x=>x.id===tid);
  const m = t?.knockoutBracket?.[roundIdx]?.find(x=>x.id===matchId);
  if(!m){ toast('This match is no longer in the bracket. Refresh and try again.', true); return }
  const fmt = koFmt(t, m), legs = koLegs(t, m), saved = koHasSaved(t, m);
  openModal(`
    <div class="modal-head"><div class="modal-title">${esc(koCode(t, m))}${koTag(m) ? ` · ${esc(koTag(m))}` : ''}</div><button type="button" class="btn btn-ghost btn-icon" onclick="closeModal()" aria-label="Close">${ICON_X}</button></div>
    <div class="modal-body" style="display:flex;flex-direction:column;gap:16px">
      <div class="page-sub">${fmt==='bo3'?'Best of 3: enter the goals in each game. First to win 2 games goes through; game 3 is only needed at 1–1.':fmt==='2leg'?'Two legs: enter the goals in each leg. The aggregate score decides who goes through.':'Single match: enter the final score.'} ${koTieMatch(t, m) ? 'If the aggregate is level, enter the tie-breaker match; if that is level too, the penalty shoot-out.' : 'If it ends level, enter the penalty shoot-out.'}</div>
      ${koEntryHTML(t, m, roundIdx, 'km')}
    </div>
    <div class="modal-foot">
      ${m.winner || legs.some(l=>hasScore(l[0])||hasScore(l[1])) ? `<button type="button" class="btn btn-ghost" style="margin-right:auto;color:var(--danger-ink)" onclick="clearKnockoutResult('${tid}',${roundIdx},'${matchId}')">Clear result</button>`:''}
      ${saved ? `<button type="button" class="btn btn-secondary" onclick="closeModal()">Cancel</button><button type="button" class="btn btn-primary" onclick="confirmKoSave('${tid}',${roundIdx},'${matchId}','km')">${ic('check',16)}Save</button>` : autoFootHTML()}
    </div>`);
  koPreview(tid, roundIdx, matchId);
  // New scores save as you type; once scores are saved, changes wait for Save (and a confirmation if a saved score changes).
  if(saved) enterSaves(()=>confirmKoSave(tid, roundIdx, matchId, 'km'));
  else {
    autoSave(()=>saveKnockoutMatch(tid, roundIdx, matchId, false, true), 'input', 900);
    enterSaves(()=>{ AUTO.fn = null; clearTimeout(AUTO.timer); saveKnockoutMatch(tid, roundIdx, matchId) });
  }
}

/* The score boxes for one knockout tie (legs or games, tie-breaker, penalties, summary).
   px prefixes every id, so the same form works in the pop-up ('km') and on the Enter scores page. */
function koEntryHTML(t, m, ri, px){
  const fmt = koFmt(t, m), labels = koFieldLabels(fmt), legs = koLegs(t, m);
  const p = [m.team1, m.team2].map(id=>STORE.players.find(x=>x.id===id) || {name: playerName(id)});
  const v = x => hasScore(x) ? x : '';
  const cols = `minmax(0,1fr) repeat(${labels.length}, minmax(42px,62px))${labels.length>1?' minmax(48px,70px)':''}`;
  const totalHead = labels.length>1 ? `<span class="ko-th ko-total-col">${fmt==='bo3'?'Series':'Aggregate'}</span>` : '';
  return `
      <div class="ko-entry-wrap">
        <div class="ko-entry" style="grid-template-columns:${cols}">
          <span></span>${labels.map(l=>`<span class="ko-th">${l}</span>`).join('')}${totalHead}
          ${[0,1].map(side=>`
            <span class="ko-player">${renderAvatar(p[side],30)}<span>${esc(p[side].name)}</span></span>
            ${legs.map((l,i)=>`<input class="form-input ko-input" type="number" inputmode="numeric" min="0" max="99" id="${px}_${i}_${side}" value="${v(l[side])}" aria-label="${esc(p[side].name)} ${labels[i]}" oninput="koPreview('${t.id}',${ri},'${m.id}','${px}')">`).join('')}
            ${labels.length>1?`<span class="ko-total" id="${px}_tot_${side}">–</span>`:''}
          `).join('')}
        </div>
      </div>
      ${koTieMatch(t, m) ? `<div class="ko-pens hidden" id="${px}_tb">
        <div class="form-label" style="margin:0">Tie-breaker match</div>
        <div class="ko-pens-row">
          <label class="ko-pen">${esc(p[0].name)}<input class="form-input ko-input" type="number" inputmode="numeric" min="0" max="99" id="${px}_tb_0" value="${v(m.tb?.a)}" oninput="koPreview('${t.id}',${ri},'${m.id}','${px}')"></label>
          <span class="score-vs" style="margin:0">–</span>
          <label class="ko-pen">${esc(p[1].name)}<input class="form-input ko-input" type="number" inputmode="numeric" min="0" max="99" id="${px}_tb_1" value="${v(m.tb?.b)}" oninput="koPreview('${t.id}',${ri},'${m.id}','${px}')"></label>
        </div>
      </div>` : ''}
      <div class="ko-pens hidden" id="${px}_pens">
        <div class="form-label" style="margin:0">Penalty shoot-out</div>
        <div class="ko-pens-row">
          <label class="ko-pen">${esc(p[0].name)}<input class="form-input ko-input" type="number" inputmode="numeric" min="0" max="99" id="${px}_p_0" value="${v(m.pens?.a)}" oninput="koPreview('${t.id}',${ri},'${m.id}','${px}')"></label>
          <span class="score-vs" style="margin:0">–</span>
          <label class="ko-pen">${esc(p[1].name)}<input class="form-input ko-input" type="number" inputmode="numeric" min="0" max="99" id="${px}_p_1" value="${v(m.pens?.b)}" oninput="koPreview('${t.id}',${ri},'${m.id}','${px}')"></label>
        </div>
      </div>
      <div class="ko-summary" id="${px}_sum" role="status"></div>
`;
}

function koReadInputs(fmt, px='km'){
  const n = koLegCount(fmt), legs = [];
  const rd = id => { const el = document.getElementById(id); return el && el.disabled ? null : readScore(id) };
  for(let i=0;i<n;i++) legs.push([rd(`${px}_${i}_0`), rd(`${px}_${i}_1`)]);
  const pens = document.getElementById(`${px}_pens`).classList.contains('hidden') ? null : [readScore(`${px}_p_0`), readScore(`${px}_p_1`)];
  const tbBox = document.getElementById(`${px}_tb`);
  const tb = tbBox ? (tbBox.classList.contains('hidden') ? [null, null] : [readScore(`${px}_tb_0`), readScore(`${px}_tb_1`)]) : undefined;
  return {legs, pens, tb};
}

function koPreview(tid, roundIdx, matchId, px='km'){
  const t = STORE.tournaments.find(x=>x.id===tid);
  const m = t.knockoutBracket[roundIdx].find(x=>x.id===matchId);
  const fmt = koFmt(t, m);
  const pensBox = document.getElementById(`${px}_pens`);
  const n = koLegCount(fmt), legs = [];
  for(let i=0;i<n;i++) legs.push([readScore(`${px}_${i}_0`), readScore(`${px}_${i}_1`)]);
  const pens = [readScore(`${px}_p_0`), readScore(`${px}_p_1`)];
  const tbBox = document.getElementById(`${px}_tb`);
  const tbv = tbBox ? [readScore(`${px}_tb_0`), readScore(`${px}_tb_1`)].map(x=>Number.isNaN(x)?null:x) : undefined;
  const r = evalKO(fmt, legs.map(l=>l.map(x=>Number.isNaN(x)?null:x)), pens, tbv);
  if(tbBox) tbBox.classList.toggle('hidden', !r.needTb);
  pensBox.classList.toggle('hidden', !r.level || (r.needTb && !r.tbLevel));
  [0,1].forEach(side=>{ const el = document.getElementById(`${px}_tot_${side}`); if(el) el.textContent = r.total ? r.total[side] : '–' });
  if(fmt==='bo3'){
    const w=[0,0]; legs.slice(0,2).forEach(l=>{ if(hasScore(l[0])&&hasScore(l[1])&&!Number.isNaN(l[0])&&!Number.isNaN(l[1])){ if(l[0]>l[1]) w[0]++; else if(l[1]>l[0]) w[1]++ } });
    const notNeeded = w[0]===2 || w[1]===2;
    [0,1].forEach(side=>{ const el = document.getElementById(`${px}_2_${side}`); if(el){ el.disabled = notNeeded; el.placeholder = notNeeded ? '—' : '' } });
  }
  const nm = i => playerName(i===0 ? m.team1 : m.team2);
  const tot = r.total ? `${r.total[0]}–${r.total[1]}` : '';
  let msg, cls = '';
  if(legs.some(l=>Number.isNaN(l[0])||Number.isNaN(l[1]))) { msg = 'Scores must be whole numbers, 0 or more.'; cls = 'warn' }
  else if(legs.some(l=>hasScore(l[0])!==hasScore(l[1]))) { msg = 'Enter both scores for each '+(fmt==='bo3'?'game':fmt==='2leg'?'leg':'match')+' you fill in.'; cls = 'warn' }
  else if(!r.played){ msg = 'Enter the scores as they come in. You can save part-way through and finish later.'; cls = 'idle' }
  else if(!r.complete) msg = fmt==='bo3' ? `Series ${tot} so far. Enter the next game when it is played.` : `Leg 1 played (${tot}). Enter leg 2 to settle the tie.`;
  else if(r.winner!==null){
    const how = fmt==='bo3' ? `wins the series ${r.total[r.winner]}–${r.total[1-r.winner]}` : fmt==='2leg' ? `wins ${r.total[r.winner]}–${r.total[1-r.winner]} on aggregate` : `wins ${r.total[r.winner]}–${r.total[1-r.winner]}`;
    msg = `<b>${esc(nm(r.winner))}</b> ${r.byTb ? `wins the tie-breaker match ${tbv[r.winner]}–${tbv[1-r.winner]} after ${tot} on aggregate` : r.byPens ? `goes through on penalties (${pens[r.winner]}–${pens[1-r.winner]}) after ${tot}${r.needTb ? ` and a ${tbv[0]}–${tbv[1]} tie-breaker` : ''}` : how}.`; cls = 'ok';
  } else if(r.needTb && !r.tbLevel){ msg = `Level at ${tot} on aggregate. Play the tie-breaker match and enter its score.`; cls = 'warn' }
  else { msg = `Level at ${tot}${r.tbLevel ? ' and in the tie-breaker' : ''}. Enter the penalty shoot-out to decide who goes through.`; cls = 'warn' }
  const sum = document.getElementById(`${px}_sum`); if(!sum) return;
  sum.className = 'ko-summary ' + cls;
  sum.innerHTML = msg;
}

async function clearKnockoutResult(tid, roundIdx, matchId){
  const t = STORE.tournaments.find(x=>x.id===tid), m = t?.knockoutBracket?.[roundIdx]?.find(x=>x.id===matchId); if(!m) return;
  const later = m.winner && t.knockoutBracket.slice(roundIdx+1).some(r=>r.some(x=>x.team1===m.winner || x.team2===m.winner));
  const ok = await confirmDialog('Clear result', `Clear the result of ${playerName(m.team1)} vs ${playerName(m.team2)}?${later ? ` ${playerName(m.winner)} will also be removed from the next round, along with any result there.` : ''}`, 'Clear result');
  if(!ok){ if(!document.getElementById('kqc_'+matchId)) openKnockoutMatchModal(tid, roundIdx, matchId); return }
  saveKnockoutMatch(tid, roundIdx, matchId, true);
}
function saveKnockoutMatch(tid, roundIdx, matchId, clear=false, auto=false, px='km', vals=null){
  if(!auto) AUTO.fn = null;
  const say = msg => { if(auto) return msg; toast(msg, true) };
  const t0 = STORE.tournaments.find(x=>x.id===tid);
  const fmt = koFmt(t0, t0.knockoutBracket[roundIdx].find(x=>x.id===matchId));
  let legs = [], pens = null, tb;
  if(!clear){
    ({legs, pens, tb} = vals || koReadInputs(fmt, px));
    if(legs.some(l=>Number.isNaN(l[0])||Number.isNaN(l[1])) || (pens && pens.some(x=>Number.isNaN(x))) || (tb && tb.some(x=>Number.isNaN(x)))) return say('Scores must be whole numbers (0 or more)');
    if(tb && hasScore(tb[0])!==hasScore(tb[1])) return say('Enter both scores for the tie-breaker match');
    const half = legs.findIndex(l=>hasScore(l[0])!==hasScore(l[1]));
    if(half>=0) return say(`Enter both scores for ${koFieldLabels(fmt)[half]}`);
    if(auto && pens && hasScore(pens[0])!==hasScore(pens[1])) return 'Enter both penalty scores';
  }
  const r = clear ? {winner:null, played:0} : evalKO(fmt, legs, pens, tb);
  if(!clear && r.level && !r.byPens && !r.byTb){
    return say(r.needTb && !r.tbLevel ? 'Level on aggregate. Enter the tie-breaker score.' : pens && hasScore(pens[0]) && hasScore(pens[1]) ? 'A penalty shoot-out cannot end level' : 'Scores are level. Enter the penalty shoot-out.');
  }
  const {all, t} = getT(tid);
  const m = t.knockoutBracket[roundIdx].find(x=>x.id===matchId);
  const L = i => legs[i] || [null,null];
  if(fmt==='bo3'){
    m.games = clear ? null : legs.map(l=>({a:l[0], b:l[1]}));
    m.score1 = r.total ? r.total[0] : null; m.score2 = r.total ? r.total[1] : null;
  } else {
    m.score1 = L(0)[0]; m.score2 = L(0)[1];
    if(fmt==='2leg'){ m.leg2Score1 = L(1)[0]; m.leg2Score2 = L(1)[1] }
  }
  m.pens = !clear && r.byPens ? {a:pens[0], b:pens[1]} : null;
  m.tb = !clear && r.needTb && tb && hasScore(tb[0]) && hasScore(tb[1]) ? {a:tb[0], b:tb[1]} : null;
  m.winner = r.winner===null || r.winner===undefined ? null : (r.winner===0 ? m.team1 : m.team2);
  const stamp = new Date().toISOString();
  if(clear) delete m.scoredAt; else m.scoredAt = stamp;
  t.resultsAt = stamp;
  propagateBracket(t.knockoutBracket);
  DB.set('tournaments', all);
  if(auto){ rerender(); return true }
  closeModal();
  rerender();
  toast(clear ? 'Result cleared' : m.winner ? `${playerName(m.winner)} goes through` : 'Result saved · tie still in progress');
}

function openCompleteTournamentModal(tid){
  if(!isAdmin()){ toast('Admin access required', true); return }
  const t = STORE.tournaments.find(x=>x.id===tid);
  if(frMode(t)==='vs') return completeFriendlyVs(tid);
  let champ=null, runner=null, third=null, fourth=null;
  if(t.format!=='league' && t.knockoutBracket?.length){
    const final = t.knockoutBracket[t.knockoutBracket.length-1][0];
    if(final?.winner){ champ = final.winner; runner = final.winner===final.team1 ? final.team2 : final.team1 }
    const tm = thirdMatchOf(t);
    if(tm?.winner){ third = tm.winner; fourth = loserOf(tm) }
    else if(t.knockoutBracket.length>=2){
      const semis = t.knockoutBracket[t.knockoutBracket.length-2].filter(m=>m.winner && !m.isBye).map(m=>m.winner===m.team1?m.team2:m.team1).filter(x=>x && x!==champ && x!==runner && x!==final?.team1 && x!==final?.team2);
      if(semis.length===1) third = semis[0];
      else if(semis.length===2){
        const st = calculateAllStats();
        [third, fourth] = semis.sort((a,b)=>(st[b]?.wins||0)-(st[a]?.wins||0));
      }
    }
  } else if(t.format==='league' && t.groupData?.[0]){
    const s = computeStandings(t, t.groupData[0]);
    champ = s[0]?.playerId; runner = s[1]?.playerId; third = s[2]?.playerId; fourth = s[3]?.playerId;
  }
  if(runner && runner===champ) runner = null;
  if(third && (third===champ || third===runner)) third = null;
  if(fourth && [champ, runner, third].includes(fourth)) fourth = null;
  if(t.fourthPlace) fourth = t.fourthPlace;
  const options = sel => `<option value="">— Select —</option>` + (t.registrations||[]).map(r=>`<option value="${r.playerId}" ${r.playerId===sel?'selected':''}>${esc(playerName(r.playerId))}</option>`).join('');
  openModal(`
    <div class="modal-head"><div class="modal-title">Complete Tournament</div><button class="btn btn-ghost btn-icon" onclick="closeModal()" aria-label="Close">${ICON_X}</button></div>
    <div class="modal-body">
      <div class="text-sm text-muted mb-16">Placings are filled in from the results. ${t.format!=='league' && !thirdMatchOf(t)?'Third place defaults to the losing semi-finalist with more wins. ':''}${isFriendly(t) ? 'Friendly matches and the champion bonus (+10) count on the leaderboard; the champion\'s team goes into the Hall of Fame as Winner. Once completed you can export the result poster with each player\'s team.' : 'The champion gets +10 on the leaderboard as soon as the Final is decided. Completing confirms them and adds the champion, runner-up and 3rd place to the Hall of Fame.'}</div>
      <div class="form-group"><label class="form-label" for="ct_champ">Champion</label><select class="form-select ct-pick" id="ct_champ" onchange="syncPlacings()">${options(champ)}</select></div>
      <div class="form-group"><label class="form-label" for="ct_runner">Runner-up</label><select class="form-select ct-pick" id="ct_runner" onchange="syncPlacings()">${options(runner)}</select></div>
      <div class="form-group"><label class="form-label" for="ct_third">Third place</label><select class="form-select ct-pick" id="ct_third" onchange="syncPlacings()">${options(third)}</select></div>
      <div class="form-group"><label class="form-label" for="ct_fourth">Fourth place (optional)</label><select class="form-select ct-pick" id="ct_fourth" onchange="syncPlacings()">${options(fourth)}</select></div>
      <div class="text-xs text-muted">A player can only hold one place. Players already picked are greyed out in the other lists.</div>
    </div>
    <div class="modal-foot">
      <button class="btn btn-secondary" onclick="closeModal()">Cancel</button>
      <button class="btn btn-primary" onclick="completeTournament('${tid}')">Complete Tournament</button>
    </div>`);
  syncPlacings();
}
function syncPlacings(){
  const sels = [...document.querySelectorAll('.ct-pick')];
  sels.forEach(sel=>{
    const taken = new Set(sels.filter(o=>o!==sel).map(o=>o.value).filter(Boolean));
    [...sel.options].forEach(op=>{ if(!op.value) return; op.disabled = taken.has(op.value); op.textContent = playerName(op.value) + (taken.has(op.value) ? ' (already placed)' : '') });
  });
}

function completeTournament(tid){
  const c = document.getElementById('ct_champ').value || null, r = document.getElementById('ct_runner').value || null, th = document.getElementById('ct_third').value || null, fo = document.getElementById('ct_fourth')?.value || null;
  if(!c){ toast('Choose a champion', true); return }
  const picks = [c,r,th,fo].filter(Boolean);
  if(new Set(picks).size !== picks.length){ toast('Each placing needs a different player', true); return }
  const {all, t} = getT(tid);
  t.champion = c; t.runnerUp = r; t.thirdPlace = th; t.fourthPlace = fo;
  t.status = 'completed';
  t.completedAt = new Date().toISOString();
  t.resultsAt = t.completedAt;
  DB.set('tournaments', all);
  // Hall of Fame: this tournament's champion, runner-up and 3rd place are replaced with the ones just picked.
  const nm = String(t.name||'').trim().toLowerCase(), PL = {champion:1, runner_up:1, third:1};
  const mine = h => h.type in PL && (h.sourceId ? h.sourceId===t.id : String(h.tournament||'').trim().toLowerCase()===nm);
  const day = t.completedAt;
  const add = [['champion',c],['runner_up',r],['third',th]].filter(([,pid])=>pid).map(([type,pid])=>({id:uid(), playerId:pid, playerName:playerName(pid), type, title:'', tournament:t.name, organizer:'ours', organizerName:'', date:day.slice(0,7), when:day, note:'', sourceId:t.id, createdAt:day}));
  if(!isFriendly(t)) DB.set('hof', DB.get('hof').filter(h=>!mine(h)).concat(add).sort(hofSort));
  closeModal();
  currentTab = 'tab-overview';
  rerender();
  toast(isFriendly(t) ? 'Friendly completed' : 'Tournament completed · Leaderboard and Hall of Fame updated');
}

function editTournament(tid){
  if(completedLocked(STORE.tournaments.find(x=>x.id===tid))){ unlockCompleted(tid, ()=>{ rerender(); setTimeout(()=>editTournament(tid), 260) }); return }
  if(!isAdmin()){ toast('Admin access required', true); return }
  const t = STORE.tournaments.find(x=>x.id===tid);
  const locked = t.groupsDrawn || t.knockoutDrawn;
  openModal(`
    <div class="modal-head"><div class="modal-title">Edit Tournament</div><button class="btn btn-ghost btn-icon" onclick="closeModal()" aria-label="Close">${ICON_X}</button></div>
    <div class="modal-body">
      <div class="form-group"><label class="form-label" for="e_name">Name</label><input class="form-input" id="e_name" value="${esc(t.name)}" maxlength="80"></div>
      ${imageFieldHTML('tlogo', 'Tournament logo', 'Shown on the tournament page, cards and exported images. Drag and zoom to fit it in the square.')}
      <div class="form-row">
        ${!isFriendly(t) && (t.status==='open' || t.status==='draft') ? `<div class="config-helper" style="grid-column:1/-1">Start date, groups and deadlines are set when you start the tournament, after registration closes.</div>` : ''}
        <div class="form-group ${!isFriendly(t) && (t.status==='open' || t.status==='draft') ? 'hidden' : ''}"><label class="form-label" for="e_datetime_d">Start date &amp; time</label>${dtField('e_datetime', t.startDateTime||'', '20:00')}</div>
        <div class="form-group ${isFriendly(t) || t.status==='open' || t.status==='draft' ? 'hidden' : ''}"><label class="form-label" for="e_deadline_d">Group stage deadline</label>${dtField('e_deadline', t.groupDeadline||'')}</div>
      </div>
      ${isFriendly(t) ? `<div class="fr-tgrid mb-16">${[0,1].map(i=>`<fieldset class="fr-tf"><legend><i class="tm-dot tm-${i}" aria-hidden="true"></i>Team ${i?'B':'A'}</legend>
          <div class="form-group"><label class="form-label" for="e_team${i}">Team name</label><input class="form-input" id="e_team${i}" maxlength="40" value="${esc(frTeamName(t,i))}"></div>
          ${imageFieldHTML('elogo'+i, 'Team logo', 'Shown on the scoreboard and exports. A square logo works best.')}
        </fieldset>`).join('')}</div>
        ${!t.knockoutDrawn ? `<div class="text-xs text-muted mb-16">Players are changed with <b>Edit teams</b> on the Teams tab until the friendly starts.</div>` : ''}` : ''}
      <div class="form-row">
        <div class="form-group"><label class="form-label" for="e_status">Status</label>
          <select class="form-select" id="e_status">
            ${[['draft','Draft (admins only)'],['open','Open'],['active','Live'],['completed','Completed']].map(([v,l])=>`<option value="${v}" ${t.status===v?'selected':''}>${l}</option>`).join('')}
          </select>
        </div>
      </div>
      ${regSettingsHTML('e', t)}
      ${t.format==='group_knockout'?`
        ${t.status==='open' || t.status==='draft' ? `<div class="config-helper">Groups and qualifiers are set when you start the tournament.</div>` : ''}
        <div class="form-row ${t.status==='open' || t.status==='draft' ? 'hidden' : ''}">
          <div class="form-group"><label class="form-label" for="e_groups">Number of Groups</label><input class="form-input" type="number" id="e_groups" value="${t.groups||2}" min="1" max="16"></div>
          <div class="form-group"><label class="form-label" for="e_qualify">Qualify per Group</label><input class="form-input" type="number" id="e_qualify" value="${t.qualifyPerGroup||2}" min="1" max="8"></div>
        </div>
        <div class="form-group"><label class="form-label" for="e_seed">Knockout Seeding</label>
          <select class="form-select" id="e_seed">
            <option value="dynamic" ${t.seeding!=='random'?'selected':''}>Seeded by group finish</option>
            <option value="random" ${t.seeding==='random'?'selected':''}>Random</option>
          </select>
        </div>
        ${locked?'<div class="text-xs text-muted mb-16">Group count applies the next time you redraw. Qualifiers and seeding apply when the bracket is drawn.</div>':''}`:''}
      ${t.format!=='league' && frMode(t)!=='vs'?`
        <div class="form-group"><label class="form-label" for="e_ko">Knockout Match Format</label>
          <select class="form-select" id="e_ko">
            ${[['single','Single Match'],['bo3','Best of 3'],['2leg','2-Leg']].map(([v,l])=>`<option value="${v}" ${t.knockoutFormat===v?'selected':''}>${l}</option>`).join('')}
          </select>
        </div>
        <div class="form-group"><label class="form-label" for="e_final">Final Match Format</label>
          <select class="form-select" id="e_final">
            ${[['','Same as other rounds'],['single','1 Leg (single match)'],['2leg','2 Legs (aggregate)'],['bo3','Best of 3']].map(([v,l])=>`<option value="${v}" ${(t.finalFormat||'')===v?'selected':''}>${l}</option>`).join('')}
          </select>
          <div class="text-xs text-muted" style="margin-top:6px">The Final can be played differently from the other rounds, for example best of 3 when the rest are 2 legs.</div>
        </div>
        <label class="check-row" style="display:flex;align-items:flex-start;gap:10px;margin-bottom:16px;cursor:pointer">
          <input type="checkbox" id="e_third" ${t.thirdPlaceMatch?'checked':''} style="width:20px;height:20px;margin-top:2px;flex:none">
          <span><b>3rd place match</b><br><span class="text-xs text-muted">The two semi-final losers play for 3rd place, with the same format, rules and match settings as the Final.</span></span>
        </label>`:''}
      <div class="card" style="background:var(--surface-2);padding:16px">
        <div class="card-title" style="margin-bottom:12px">Prize Pool</div>
        <div class="form-row-3">
          <div class="form-group"><label class="form-label" for="e_p1">Champion</label><input class="form-input" id="e_p1" value="${esc(t.prize?.champion||'')}"></div>
          <div class="form-group"><label class="form-label" for="e_p2">Runner-up</label><input class="form-input" id="e_p2" value="${esc(t.prize?.runnerUp||'')}"></div>
          <div class="form-group"><label class="form-label" for="e_p3">Third Place</label><input class="form-input" id="e_p3" value="${esc(t.prize?.thirdPlace||'')}"></div>
        </div>
      </div>
      <div class="form-group mt-16"><label class="form-label" for="e_desc">Description</label><textarea class="form-textarea" id="e_desc">${esc(t.description||'')}</textarea></div>
    </div>
    <div class="modal-foot">
      <button class="btn btn-secondary" onclick="closeModal()">Cancel</button>
      <button class="btn btn-primary" onclick="saveTournamentEdit('${tid}')">Save Changes</button>
    </div>`, 'lg');
  initImageField('tlogo', LOGO_OPTS, t.logo ? {image:t.logo, src:t.logoSrc, crop:t.logoCrop} : null);
  if(isFriendly(t)) frTeams(t).forEach((tm,i)=>initImageField('elogo'+i, TEAM_LOGO_OPTS, tm.logo ? {image:tm.logo, src:tm.logoSrc, crop:tm.logoCrop} : null));
}

function saveTournamentEdit(tid){
  const name = cleanText(document.getElementById('e_name').value);
  if(!name){ toast('Enter a tournament name', true); return }
  const {all, t} = getT(tid);
  t.name = name;
  const dt = readDT('e_datetime');
  t.startDateTime = dt; t.date = dt ? dt.slice(0,10) : t.date;
  const newDeadline = readDT('e_deadline');
  if(newDeadline !== t.groupDeadline){ t.groupDeadline = newDeadline; t.deadlineProcessed = false }
  t.status = document.getElementById('e_status').value;
  readRegSettings('e', t);
  t.description = document.getElementById('e_desc').value.trim();
  t.prize = { champion: document.getElementById('e_p1').value.trim(), runnerUp: document.getElementById('e_p2').value.trim(), thirdPlace: document.getElementById('e_p3').value.trim() };
  if(t.format==='group_knockout'){
    if(!(t.status==='open' || t.status==='draft')){ t.groups = Math.max(1, +document.getElementById('e_groups').value||1);
    t.qualifyPerGroup = Math.max(1, +document.getElementById('e_qualify').value||1) }
    t.seeding = document.getElementById('e_seed').value;
  }
  if(isFriendly(t)) [0,1].forEach(i=>{ const tm = t.friendly.teams[i], v = cleanText(document.getElementById('e_team'+i)?.value); if(v) tm.name = v;
    applyImage(tm, 'logo', imageFieldValue('elogo'+i)); if(!tm.logo){ delete tm.logo; delete tm.logoSrc; delete tm.logoCrop } });
  if(t.format!=='league' && frMode(t)!=='vs'){
    const ko = document.getElementById('e_ko').value;
    if(ko!==t.knockoutFormat && (t.knockoutBracket||[]).flat().some(m=>!m.isBye && m.winner)){ toast('Knockout results exist, so the match format stays as it is. Redraw the bracket to change it.', true) }
    else t.knockoutFormat = ko;
    let ff = document.getElementById('e_final')?.value || '';
    if(ff===t.knockoutFormat) ff = '';
    const finalM = (t.knockoutBracket||[]).at(-1)?.[0];
    const finalPlayed = finalM && (finalM.winner || koLegs(t, finalM).some(l=>hasScore(l[0])||hasScore(l[1])));
    if((ff||'')!==(t.finalFormat||'') && finalPlayed) toast('The Final already has scores, so its format stays as it is. Clear its result first to change it.', true);
    else { if(ff) t.finalFormat = ff; else delete t.finalFormat }
    const wantThird = !!document.getElementById('e_third')?.checked, tm = thirdMatchOf(t);
    if(!wantThird && tm && (tm.winner || koLegsAny(tm))) toast('The 3rd place match already has scores, so it stays. Clear its result first to remove it.', true);
    else { if(wantThird) t.thirdPlaceMatch = true; else delete t.thirdPlaceMatch; ensureThirdMatch(t) }
  }
  applyImage(t, 'logo', imageFieldValue('tlogo'));
  DB.set('tournaments', all);
  closeModal();
  rerender();
  toast('Tournament updated');
}

/* A player's matches in this tournament, opened by tapping them in the standings.
   Organisers can enter and change group results right here: − / + steppers, no searching. */
let PM_OPEN = null;
function pmCanEnter(t){ return isAdmin() && scoreTabAvailable(t) && (t.fixtures||[]).length > 0 && !groupLocked(t) }
function openPlayerMatches(tid, pid){
  const t = STORE.tournaments.find(x=>x.id===tid); if(!t) return;
  PM_OPEN = {tid, pid, fid:null};
  openModal(`<div id="pmWrap">${pmInnerHTML(t, pid)}</div>`);
  document.getElementById('modal').onclick = e=>{ if(e.target.id==='modal') pmClose() };
}
function pmClose(){ PM_OPEN = null; closeModal() }
function pmInnerHTML(t, pid){
  const p = STORE.players.find(x=>x.id===pid) || {name:'Unknown player'};
  const enter = pmCanEnter(t);
  // Organiser picked a match: just that match with − / +, and Back to the list.
  const f = enter && PM_OPEN?.fid ? (t.fixtures||[]).find(x=>x.id===PM_OPEN.fid) : null;
  if(f) return `<div class="modal-head"><button type="button" class="btn btn-ghost btn-sm pm-back" onclick="pmBack()">${ic('arrow-left',18)}<span>${esc(p.name)}</span></button><button type="button" class="btn btn-ghost btn-icon" onclick="pmClose()" aria-label="Close">${ICON_X}</button></div>
    <div class="modal-body pm-one">${qsCard(t, f, false, 'pq')}</div>`;
  const ro = pmReadOnlyHTML(t.id, pid, false, enter);
  const sum = (v,l) => `<span><b>${v}</b>${l}</span>`;
  return `<div class="modal-head"><div class="pm-head">${renderAvatar(p, 40)}<div style="min-width:0"><div class="modal-title">${esc(p.name)}</div><div class="text-sm text-muted">${esc(t.name)}</div></div></div><button type="button" class="btn btn-ghost btn-icon" onclick="pmClose()" aria-label="Close">${ICON_X}</button></div>
    <div class="modal-body" style="display:flex;flex-direction:column;gap:14px">
      <div class="pm-sum">${sum(ro.done.length,'Played')}${sum(ro.W,'W')}${sum(ro.D,'D')}${sum(ro.L,'L')}${sum(`${ro.gf}–${ro.ga}`,'Goals')}</div>
      ${enter && ro.list.some(x=>x.tap) ? `<p class="pm-tip">${ic('square-pen',15)}Tap a match to enter or change its score.</p>` : ''}
      ${ro.list.length ? `<ul class="pm-list">${ro.rowsHTML}</ul>` : `<div class="empty"><div class="empty-title">No matches yet</div><div class="text-sm">Matches appear when the tournament starts.</div></div>`}
      <button type="button" class="btn btn-white" onclick="pmClose(); selectedPlayerFilter='${pid}'; switchTab('tab-player')">Open in Player View ${ICON.arrow}</button>
    </div>`;
}
function pmPick(fid){ if(!PM_OPEN) return; PM_OPEN.fid = fid; pmRefresh(); const b = document.querySelector('#pmWrap .modal-body'); if(b) b.scrollTop = 0 }
function pmBack(){ if(!PM_OPEN) return; PM_OPEN.fid = null; pmRefresh() }
/* After a save: redraw the open window, keeping its scroll; after a confirm window, open it again. */
function pmRefresh(){
  if(!PM_OPEN) return;
  const w = document.getElementById('pmWrap'), t = STORE.tournaments.find(x=>x.id===PM_OPEN.tid);
  if(!w || !t) return;
  const y = w.querySelector('.modal-body')?.scrollTop || 0;
  w.innerHTML = pmInnerHTML(t, PM_OPEN.pid);
  const body = w.querySelector('.modal-body'); if(body) body.scrollTop = y;
}
function pmReopen(){ if(PM_OPEN) setTimeout(()=>{ if(PM_OPEN && !_confirmResolve && !document.getElementById('pmWrap')) openPlayerMatches(PM_OPEN.tid, PM_OPEN.pid) }, 280) }
async function pmClear(tid, fid){ await clearFixtureResult(tid, fid); if(PM_OPEN) PM_OPEN.fid = null; pmReopen() }

/* A player's matches as a read-only list (everyone; organisers see knockout ties here). */
function pmReadOnlyHTML(tid, pid, onlyKo, enter){
  const t = STORE.tournaments.find(x=>x.id===tid); if(!t) return;
  const p = STORE.players.find(x=>x.id===pid) || {name:'Unknown player'};
  const list = getPlayerFixtures(t, pid).filter(f=>!onlyKo || f.ko).map((f,i)=>({...f, _i:i}))
    .sort((a,b)=> (!!b.result - !!a.result) || (a.result ? String(b.at||'').localeCompare(String(a.at||'')) : 0) || a._i-b._i);
  const done = list.filter(f=>f.result && f.result!=='np');
  const n = r => done.filter(f=>f.result===r).length;
  let gf=0, ga=0; done.forEach(f=>{ if(f.goals){ gf+=f.goals[0]; ga+=f.goals[1] } });
  const W=n('win'), D=n('draw'), L=n('loss');
  const sum = (v,l) => `<span><b>${v}</b>${l}</span>`;
  const rows = list.map(f=>{
    const opp = STORE.players.find(x=>x.id===f.opponent) || {name: f.opponent ? 'Unknown player' : 'To be decided'};
    const cls = f.result==='win' ? 'w' : f.result==='loss' ? 'l' : f.result==='draw' ? 'd' : f.result==='np' ? 'np' : 'p';
    const tag = {w:'W', l:'L', d:'D', np:'–', p:''}[cls];
    f.tap = enter && f.fid && !f.forfeit;
    return `<li class="pm-row ${f.tap?'pm-tap':''}"${f.tap ? ` role="button" tabindex="0" aria-label="${f.result ? 'Change' : 'Enter'} the score against ${esc(opp.name)}" onclick="pmPick('${f.fid}')" onkeydown="if(event.key==='Enter'){event.preventDefault();pmPick('${f.fid}')}"` : ''}>
      <span class="pm-res ${cls}">${tag || '–'}</span>
      <span class="pm-mid"><span class="pm-opp">${renderAvatar(opp, 26)}<b>${esc(opp.name)}</b></span><span class="pm-stage">${esc(f.stage)}${/ agg$/.test(f.score||'') ? ' · aggregate' : / games$/.test(f.score||'') ? ' · games won' : ''}${f.detail ? ` · ${esc(f.detail)}` : ''}${f.at && f.result ? ` · ${esc(whenText(f.at))}` : ''}</span></span>
      <span class="pm-score ${cls}">${f.score ? esc(f.score.replace(/ (agg|games)$/,'')).replace(' - ','–') : f.tap ? 'Enter' : 'vs'}</span>
    </li>`;
  }).join('');
  return {list, done, W, D, L, gf, ga, rowsHTML: rows};
}
/* =========================
   PLAYER VIEW TAB
   ========================= */
function selectPlayerView(tid, pid){
  selectedPlayerFilter = pid;
  const t = STORE.tournaments.find(x=>x.id===tid);
  document.getElementById('tab-player').innerHTML = renderPlayerViewTab(t);
}

function getPlayerFixtures(t, pid){
  const list = [];
  (t.fixtures||[]).forEach(f=>{
    if(f.team1!==pid && f.team2!==pid) return;
    const me1 = f.team1===pid, played = realResult(f);
    if(f.forfeit && f.forfeit!=='both'){ const won = f.forfeit!==pid; list.push({fid:f.id, forfeit:!!f.forfeit, stage: t.format==='league'?`Matchday ${f.matchday}`:`Group ${f.group}`, opponent: me1?f.team2:f.team1, score: won?'3 - 0':'0 - 3', goals:null, result: won?'win':'loss', detail: won ? 'Opponent forfeited' : 'Forfeited', at: f.scoredAt||''}); return }
    if(f.autoDraw && hasScore(f.score1)){ list.push({fid:f.id, forfeit:!!f.forfeit, stage: t.format==='league'?`Matchday ${f.matchday}`:`Group ${f.group}`, opponent: me1?f.team2:f.team1, score:'0 - 0', goals:null, result:'np', detail: f.forfeit ? 'Both forfeited · no points' : 'Not played · no points', at: f.scoredAt||''}); return }
    const my = me1?f.score1:f.score2, opp = me1?f.score2:f.score1;
    list.push({fid:f.id, forfeit:!!f.forfeit, stage: t.format==='league'?`Matchday ${f.matchday}`:`Group ${f.group}`, opponent: me1?f.team2:f.team1, score: played?`${my} - ${opp}`:null, goals: played?[my,opp]:null, result: !played?null: my>opp?'win':my<opp?'loss':'draw', at: f.scoredAt||''});
  });
  (t.knockoutBracket||[]).forEach(round=>round.forEach(m=>{
    if(m.isBye || (m.team1!==pid && m.team2!==pid)) return;
    const me = m.team1===pid ? 0 : 1, r = koResult(t, m), fmt = koFmt(t, m);
    const legs = koLegs(t, m).filter(l=>hasScore(l[0])&&hasScore(l[1]));
    const names = koFieldLabels(fmt);
    let detail = fmt!=='single' && !r.legacy ? legs.map((l,i)=>`${names[i]} ${l[me]}–${l[1-me]}`).join(' · ') : '';
    if(m.tb && hasScore(m.tb.a) && hasScore(m.tb.b) && (r.byTb || r.byPens)){ const tt = [m.tb.a, m.tb.b]; detail = (detail ? detail+' · ' : '') + `Tie-breaker ${tt[me]}–${tt[1-me]}` }
    if(r.byPens && m.pens){ const pp = [m.pens.a, m.pens.b]; detail = (detail ? detail+' · ' : '') + `Pens ${pp[me]}–${pp[1-me]}` }
    const decv = r.byPens && m.pens ? [m.pens.a, m.pens.b] : r.byTb && m.tb ? [m.tb.a, m.tb.b] : null;
    list.push({dec: decv ? [decv[me], decv[1-me]] : null, stage: m.round, opponent: me===0?m.team2:m.team1, score: r.played && r.total ? `${r.total[me]} - ${r.total[1-me]}${fmt==='2leg'?' agg':fmt==='bo3'?' games':''}` : null, goals: r.goals ? [r.goals[me], r.goals[1-me]] : null, detail, result: m.winner ? (m.winner===pid?'win':'loss') : null, ko:true});
  }));
  return list;
}

function renderPlayerViewTab(t){
  const registered = (t.registrations||[]).map(r=>r.playerId);
  const selectedId = selectedPlayerFilter && registered.includes(selectedPlayerFilter) ? selectedPlayerFilter : registered[0];
  if(!selectedId) return `<div class="card empty"><div class="empty-title">No players registered</div></div>`;
  const p = STORE.players.find(x=>x.id===selectedId) || {name:'Unknown player'};
  // Played matches first (latest result on top), then pending ones in schedule order.
  const fixtures = getPlayerFixtures(t, selectedId).map((f,i)=>({...f, _i:i}))
    .sort((a,b)=> (!!b.result - !!a.result) || (a.result ? String(b.at||'').localeCompare(String(a.at||'')) : 0) || a._i-b._i);
  const done = fixtures.filter(f=>f.result && f.result!=='np');
  let gf=0, ga=0; done.forEach(f=>{ if(f.goals){ gf+=f.goals[0]; ga+=f.goals[1] } });
  const wins = done.filter(f=>f.result==='win').length;
  const resBadge = r => r==='np' ? '<span class="badge badge-np">Not played · 0 pts</span>' : r==='win' ? '<span class="badge badge-completed">Win</span>' : r==='loss' ? '<span class="badge" style="background:var(--danger-tint);color:var(--danger-ink)">Loss</span>' : r==='draw' ? '<span class="badge badge-draft">Draw</span>' : '<span class="badge badge-pending">Pending</span>';
  return `
    <section class="card pv-head" style="display:flex;flex-wrap:wrap;align-items:center;gap:16px">
      ${renderAvatar(p, 64)}
      <div style="flex:1;min-width:180px">
        <div class="player-name" style="font-size:30px">${esc(p.name)}</div>
        <div class="player-meta">${esc(p.achievements||'Tournament participant')}</div>
      </div>
      <div style="min-width:200px;flex:0 1 280px">
        <label class="form-label" for="pv_search">Show player</label>
        <input type="hidden" id="pv_select" value="${selectedId}">
        <div class="h2h-combo pv-combo">
          ${renderAvatar(p, 28)}
          <input class="form-input" id="pv_search" value="${esc(p.name)}" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" name="pv-pick-${Date.now()}" placeholder="Type a player name…" aria-label="Show player — type a name"
            onfocus="this.select();pvFilter('${t.id}','')" oninput="pvFilter('${t.id}', this.value)" onkeydown="pvKey(event)" onblur="setTimeout(()=>pvClose(true), 150)">
          ${ic('search',16,'h2h-chev')}
          <div class="h2h-drop" id="pv_drop" role="listbox"></div>
        </div>
      </div>
    </section>
    <div class="grid grid-4">
      ${statTile('ball','tint-blue','Played', done.length, `${fixtures.filter(f=>!f.result).length} to play`)}
      ${statTile('trophy','tint-gold','Wins', wins)}
      ${statTile('goal','tint-green','Goals', gf, `${ga} conceded`)}
      ${statTile('check','tint-purple','Win rate', (done.length?((wins/done.length)*100).toFixed(1):'0.0')+'%')}
    </div>
    <section id="playerFixturesExport" class="export-container" style="display:flex;flex-direction:column;gap:12px">
      <div class="export-header"><div class="export-title">${esc(p.name)}</div><div class="export-subtitle">${esc(t.name)}</div></div>
      <div class="card-head no-export" style="margin:0">
        <h2 class="card-title">${esc(p.name)}'s fixtures</h2>
        <button type="button" class="export-btn" onclick="exportAsJPEG('playerFixturesExport','${slug(p.name)}_fixtures')">${ICON_DL} Export</button>
      </div>
      ${fixtures.length===0 ? `<div class="empty"><div class="empty-title">No fixtures yet</div><div class="text-sm">Fixtures appear when the tournament starts.</div></div>` : `
      <div class="table-wrap"><table class="fx-table">
        <thead><tr><th scope="col">Stage</th><th scope="col" class="t-right">Player</th><th scope="col" class="t-center">Result</th><th scope="col">Opponent</th><th scope="col" class="t-right">Outcome</th></tr></thead>
        <tbody>
        ${fixtures.map(f=>{ const opp = STORE.players.find(x=>x.id===f.opponent) || {name: f.opponent?'Unknown player':'TBD'}; return `
          <tr>
            <td class="text-muted" style="white-space:nowrap">${esc(f.stage)}</td>
            <td class="t-right"><span class="who right" style="color:var(--primary-dark)">${esc(p.name)}${renderAvatar(p,30)}</span></td>
            <td class="t-center"><span class="result-pill ${f.score?'':'pending'}">${f.score ? esc(f.score).replace(' - ',' – ') : 'vs'}</span>${f.detail?`<div class="text-xs text-muted" style="margin-top:4px;white-space:nowrap">${esc(f.detail)}</div>`:''}</td>
            <td><span class="who">${renderAvatar(opp,30)}${esc(opp.name)}</span></td>
            <td class="t-right">${resBadge(f.result)}</td>
          </tr>`}).join('')}
        </tbody></table></div>`}
    </section>`;
}

/* =========================
   TOURNAMENT RULES & MATCH SETTINGS
   Each stage (group/league, knockout) has its own rules, match settings, editor and export.
   ========================= */
const MATCH_FIELDS = [
  {k:'time', label:'Match time', opts:[6,8,10,12,15,20,25,30].map(n=>[String(n), `${n} minutes`])},
  {k:'extra', label:'Extra time', opts:[['OFF','OFF'],['ON','ON']]},
  {k:'pens', label:'Penalties', opts:[['OFF','OFF'],['ON','ON']]},
  {k:'subs', label:'Substitutions', opts:[1,2,3,4,5,6].map(n=>[String(n), String(n)])},
  {k:'windows', label:'Sub pauses', opts:[1,2,3,4,5,6].map(n=>[String(n), String(n)])},
  {k:'condition', label:'Player condition', opts:[['RANDOM','RANDOM'],['EXCELLENT','EXCELLENT']]},
  {k:'injuries', label:'Injuries', opts:[['OFF','OFF'],['ON','ON']]},
  {k:'tiebreak', label:'When level on aggregate', opts:[['MATCH','Play a tie-breaker match'],['PENS','Go straight to penalties']], tbOnly:true},
];
function fmtShort(d){ if(!d) return '—'; const dt = new Date(d); if(isNaN(dt)) return '—'; return dt.toLocaleDateString('en-GB',{day:'2-digit',month:'short'}) + ' · ' + dt.toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit'}) }
function ruleSections(t){
  const s = [];
  if(frMode(t)==='vs') return [{key:'ko', id:'ko', title:'Ties', short:'Ties'}, {key:'tb', id:'tb', title:'Tie-breaker match', short:'Tie-breaker'}];
  // Every stage has two cards (and two exports): its rules, and its match settings.
  const pair = (key, title, short) => s.push({key, part:'rules', title, short}, {key, id:key+'-set', part:'settings', title, short});
  if(t.format==='league') pair('group', 'League', 'League');
  if(t.format==='group_knockout') pair('group', 'Group stage', 'Group stage');
  if(t.format!=='league') pair('ko', t.format==='single_elimination' ? 'Knockout' : 'Knockout stage', 'Knockout');
  if(t.format!=='league') pair('final', t.thirdPlaceMatch ? 'Final & 3rd place' : 'Final', 'Final');
  if(t.format!=='league' && (t.knockoutFormat==='2leg' || finalFmt(t)==='2leg')) pair('tb', 'Tie-breaker match', 'Tie-breaker');
  return s.map(x=>({...x, id: x.id || x.key}));
}
/* A card's label: "Knockout stage · Rules" for split stages, else the stage name. */
const secLabel = sec => sec.part==='rules' ? `${sec.title} · Rules` : sec.part==='settings' ? `${sec.title} · Match settings` : sec.title;
function secHasContent(t, sec){
  if(sec.part==='rules') return !!stageData(t, sec.key).rules.trim();
  if(sec.part==='settings') return settingsList(t, sec.key).length>0 || (sec.key==='ko' && Object.values(t.rules?.roundDeadlines||{}).some(Boolean));
  return stageHasContent(t, sec.key);
}
function expectedKoRounds(t){
  if(t.format==='league') return [];
  if(frMode(t)==='vs') return [FR_ROUND];
  if(isFriendly(t) && !t.knockoutBracket?.length){ const out = []; for(let m=t.friendly.size; m>=1; m/=2) out.push(roundLabel(m)); return out }
  if(t.knockoutBracket?.length) return t.knockoutBracket.map(r=>r[0]?.round).filter(Boolean);
  const regs = (t.registrations||[]).length;
  const n = t.format==='group_knockout'
    ? distributePlayersToGroups(Math.max(regs, (t.groups||1)*(t.qualifyPerGroup||1)), t.groups||1).reduce((a,size)=>a+Math.min(size, t.qualifyPerGroup||1), 0)
    : regs;
  const P = nextPow2(Math.max(2, n));
  const out = []; for(let m=P/2; m>=1; m/=2) out.push(roundLabel(m));
  return out;
}
/* Round names with a deadline: the bracket's (or estimated) rounds first, then any saved under another name. */
function koDeadlineRounds(t){
  const base = expectedKoRounds(t), dl = t.rules?.roundDeadlines || {};
  const order = ['Round of 64','Round of 32','Round of 16','Quarter Finals','Semi Finals','Final'];
  const extra = Object.keys(dl).filter(k=>dl[k] && !base.includes(k));
  return [...base, ...extra].sort((a,b)=> (order.indexOf(a)<0?-1:order.indexOf(a)) - (order.indexOf(b)<0?-1:order.indexOf(b)));
}
function stageData(t, key){
  const r = t.rules || {};
  const pre = key==='group' ? 'group' : key==='tb' ? 'tb' : key==='final' ? 'final' : 'ko';
  const match = {...(r[pre+'Match'] || {})};
  if(key==='tb'){ const mode = tbMode(t); if(mode) match.tiebreak = mode }
  if(key==='ko' || key==='final') delete match.tiebreak;
  return { rules: r[pre+'Rules'] || '', match, custom: r[pre+'Settings'] || [] };
}
function settingsList(t, key){
  const d = stageData(t, key), m = d.match, out = [];
  if(key==='final') out.push({label:'Format', value: koLabel(finalFmt(t))});
  if(m.time) out.push({label:'Match time', value:`${m.time} min`});
  if(m.extra) out.push({label:'Extra time', value:m.extra});
  if(m.pens) out.push({label:'Penalties', value:m.pens});
  if(m.subs || m.windows) out.push({label:'Substitutions', value:[m.subs?`${m.subs} subs`:'', m.windows?`${m.windows} pause${m.windows==='1'?'':'s'}`:''].filter(Boolean).join(' · ')});
  if(m.condition) out.push({label:'Player condition', value:m.condition});
  if(m.injuries) out.push({label:'Injuries', value:m.injuries});
  if(key==='tb' && m.tiebreak) out.unshift({label:'Level on aggregate', value: m.tiebreak==='MATCH' ? 'Tie-breaker match' : 'Penalties'});
  if(key==='final' && finalFmt(t)==='2leg' && tbMode(t)) out.push({label:'Level on aggregate', value: tbMode(t)==='MATCH' ? 'Tie-breaker match' : 'Penalties'});
  if(key==='ko' && t.knockoutFormat==='2leg' && tbMode(t)) out.push({label:'Level on aggregate', value: tbMode(t)==='MATCH' ? 'Tie-breaker match' : 'Penalties'});
  return out.concat(d.custom.filter(x=>x.label && x.value));
}
function stageHasContent(t, key){
  const d = stageData(t, key);
  const dl = key==='ko' && Object.values(t.rules?.roundDeadlines||{}).some(Boolean);
  return !!(d.rules.trim() || settingsList(t, key).length || dl);
}
function hasRules(t){ return ruleSections(t).some(s=>secHasContent(t, s)) }
function ruleLines(text){ return String(text||'').split('\n').map(x=>x.replace(/^\s*(\d+[.)]|[-•*])\s*/,'').trim()).filter(Boolean) }

function rulesSectionHTML(t, sec, admin){
  const lines = ruleLines(ruleTextOf(t, sec.key));
  const settings = settingsList(t, sec.key);
  const dl = t.rules?.roundDeadlines || {};
  const rounds = sec.key==='ko' ? koDeadlineRounds(t) : [];
  const hasDl = rounds.some(x=>dl[x]);
  const finDl = t.rules?.roundDeadlines?.Final;
  const groupDl = sec.key==='group' && t.groupDeadline ? `<div class="rules-deadline"><span>${ICON.calendar}</span><div><small>${t.format==='league'?'League deadline':'Group stage deadline'}</small><b>${fmtDateTime(t.groupDeadline)}</b></div></div>`
    : sec.key==='final' && finDl ? `<div class="rules-deadline"><span>${ICON.calendar}</span><div><small>Final deadline</small><b>${fmtDateTime(finDl)}</b></div></div>` : '';
  const has = secHasContent(t, sec), showR = sec.part!=='settings', showS = sec.part!=='rules';
  return `<section class="rules-card" id="rules-${sec.id}">
    <div class="rules-card-head">
      <span class="rules-chip">${esc(sec.title)}${sec.part ? ` <i class="rules-part ${sec.part}">${sec.part==='rules' ? 'Rules' : 'Match settings'}</i>` : ''}</span>
      <span class="rules-card-actions no-export">
        ${has ? `<button type="button" class="btn-icon-square" onclick="exportRulesSheet('${t.id}','${sec.id}')" aria-label="Export ${esc(secLabel(sec))} (image or PDF)" title="Export ${esc(secLabel(sec))} (image or PDF)">${ICON_DL}</button>` : ''}
        ${admin ? `<button type="button" class="btn btn-primary btn-sm" style="min-height:44px" onclick="openRulesModal('${t.id}','${sec.key}','${sec.part||''}')">${has?'Edit':sec.part==='settings'?'Add settings':'Add rules'}</button>` : ''}
      </span>
    </div>
    ${groupDl}
    ${showR ? `<div class="rules-block rb-rules">
      <h3>Rules</h3>
      ${lines.length ? `<ol class="rules-list">${lines.map(l=>`<li>${esc(l)}</li>`).join('')}</ol>` : `<p class="rules-empty">No rules added yet.</p>`}
    </div>` : ''}
    ${showS ? `<div class="rules-block rb-settings">
      <h3>Match settings</h3>
      ${settings.length ? `<dl class="settings-grid">${settings.map(x=>`<div><dt>${esc(x.label)}</dt><dd class="${String(x.value).length>12?'long':''}">${esc(x.value)}</dd></div>`).join('')}</dl>` : `<p class="rules-empty">No match settings added yet.</p>`}
    </div>` : ''}
    ${sec.key==='ko' && showS ? `<div class="rules-block rb-dl">
      <h3>Round deadlines</h3>
      ${hasDl ? `<div class="deadline-list">${rounds.map(x=>{ const d = dl[x]; const past = d && deadlineMsOf(d) < Date.now(); return `<div class="${past?'past':''}"><span>${esc(x)}</span>${past?'<i>Passed</i>':''}<b>${d ? fmtDateTime(d) : 'Not set'}${d && !past ? `<small class="dl-cd">${cdInline(d)}</small>` : ''}</b></div>` }).join('')}</div>` : `<p class="rules-empty">No round deadlines set yet.</p>`}
    </div>` : ''}
  </section>`;
}

function renderRulesTab(t, admin){
  const secs = ruleSections(t);
  const any = hasRules(t);
  return `
    <div class="hof-bar">
      <div><h2 class="card-title">Rules &amp; match settings</h2><div class="page-sub">${any && t.rules?.updatedAt ? `Updated ${fmtDate(t.rules.updatedAt)}` : 'What every player needs to know before playing'}</div></div>
      ${any && secs.length>1 ? `<div class="hof-bar-actions"><button type="button" class="btn btn-secondary" onclick="exportRulesSheet('${t.id}')">${ICON_DL} Export all</button></div>` : ''}
    </div>
    ${!any && !admin ? `<div class="card empty"><div class="empty-title">No rules published yet</div><div class="text-sm">The organisers will post the rules and match settings here.</div></div>` :
      `<div class="grid ${secs.length>1?'grid-2':''}" style="align-items:start">${secs.map(sec=>rulesSectionHTML(t, sec, admin)).join('')}</div>`}`;
}

function settingRowHTML(label='', value=''){
  return `<div class="setting-row">
    <input class="form-input" data-cl maxlength="40" value="${esc(label)}" placeholder="Setting, e.g. Server" aria-label="Setting name">
    <input class="form-input" data-cv maxlength="60" value="${esc(value)}" placeholder="Value, e.g. Asia" aria-label="Setting value">
    <button type="button" class="btn btn-ghost btn-icon" onclick="const m=this.closest('.modal');this.parentElement.remove();m&&m.dispatchEvent(new Event('change'))" aria-label="Remove setting">${ICON_X}</button>
  </div>`;
}
function addSettingRow(){ document.getElementById('rs_custom').insertAdjacentHTML('beforeend', settingRowHTML()); const ins = document.querySelectorAll('[data-cl]'); ins[ins.length-1].focus() }

/* Rules and match settings are edited separately: part = 'rules' or 'settings'. Deadlines live in Groups & deadlines. */
function openRulesModal(tid, key, part, _again){
  if(!isAdmin()){ toast('Admin access required', true); return }
  const t = STORE.tournaments.find(x=>x.id===tid);
  if(!t) return;
  if(completedLocked(t)){ unlockCompleted(tid, ()=>{ rerender(); setTimeout(()=>openRulesModal(tid, key, part), 260) }); return }
  const sec = ruleSections(t).find(s=>s.key===key && (!part || s.part===part)) || ruleSections(t).find(s=>s.key===key);
  if(!sec){ toast('That section is not available for this tournament', true); return }
  part = part || sec.part || 'rules';
  // A stage with no match settings yet starts from the standard ones (saved straight away, editable below).
  if(part==='settings' && !Object.keys(t.rules?.[stagePre(key)+'Match']||{}).filter(k=>k!=='tiebreak').length){
    const {all, t: tt} = getT(tid); const r = {...(tt.rules||{})};
    r[stagePre(key)+'Match'] = {...standardMatch(tt, key), ...(r[stagePre(key)+'Match']||{})}; r.updatedAt = new Date().toISOString(); tt.rules = r;
    DB.set('tournaments', all); rerender();
    if(!_again) return openRulesModal(tid, key, part, true);
  }
  const d = stageData(t, key);
  const what = part==='settings' ? 'Match settings' : 'Rules';
  openModal(`
    <div class="modal-head"><div class="modal-title">${esc(sec.title)} · ${what}</div><button type="button" class="btn btn-ghost btn-icon" onclick="closeModal()" aria-label="Close">${ICON_X}</button></div>
    <div class="modal-body" style="display:flex;flex-direction:column;gap:20px">
      ${part==='settings' ? `
      <div class="page-sub">${key==='tb' ? 'Used for the tie-breaker match when a 2-leg tie is level on aggregate.' : key==='final' ? `Final format: <b>${koLabel(finalFmt(t))}</b> (change it in Edit settings).` : `Match settings for the ${esc(sec.title.toLowerCase())} of <b>${esc(t.name)}</b>.`}</div>
      <fieldset class="rules-edit">
        <legend>Match settings</legend>
        <div class="flex-between" style="margin-bottom:10px;gap:8px;flex-wrap:wrap">
          <span class="text-sm text-muted">Starts from the standard settings. Change anything below.</span>
          <button type="button" class="btn btn-secondary btn-sm" onclick="useStandardMatch('${tid}','${key}')">Use standard settings</button>
        </div>
        <div class="match-fields">
          ${MATCH_FIELDS.filter(f=>!f.tbOnly || key==='tb').map(f=>`<label class="match-field" for="mf_${f.k}"><span>${f.label}</span>
            <select class="form-select" id="mf_${f.k}" data-mf="${f.k}"><option value="">Not set</option>${f.opts.map(([v,l])=>`<option value="${v}" ${String(d.match[f.k]||'')===v?'selected':''}>${l}</option>`).join('')}</select></label>`).join('')}
        </div>
        <div class="form-label" style="margin:16px 0 8px">Other settings (optional)</div>
        <div class="settings-edit" id="rs_custom">${d.custom.map(x=>settingRowHTML(x.label, x.value)).join('')}</div>
        <button type="button" class="btn btn-ghost btn-sm" style="margin-top:6px" onclick="addSettingRow()">${ICON.plus} Add another setting</button>
      </fieldset>` : `
      <fieldset class="rules-edit">
        <legend>Rules</legend>
        <div class="flex-between" style="margin-bottom:8px">
          <span class="form-label" style="margin:0">One rule per line</span>
          <button type="button" class="btn btn-secondary btn-sm" onclick="generateRules('${tid}','${key}')">Use standard rules</button>
        </div>
        <textarea class="form-textarea rules-text" id="rr_text" rows="6" oninput="growText(this)" placeholder="Press Use standard rules to start from the standard list, then edit it.">${esc(ruleTextOf(t, key))}</textarea>
        <p class="rule-note">${key==='group' || key==='final' ? 'The number of groups, qualifiers and deadlines update by themselves when you change them in Groups &amp; deadlines.' : 'Edit any line. Pairings and deadlines update by themselves when you change them in Groups &amp; deadlines.'}</p>
      </fieldset>`}
    </div>
    <div class="modal-foot">${autoFootHTML()}</div>`, 'lg');
  const ta = document.getElementById('rr_text'); if(ta) requestAnimationFrame(()=>growText(ta));
  autoSave(()=>saveRules(tid, key, part, true), part==='settings' ? 'input change' : 'input', part==='settings' ? 300 : 800);
}
function growText(el){ el.style.height = 'auto'; el.style.height = (el.scrollHeight + 2) + 'px' }
const stagePre = key => key==='group' ? 'group' : key==='tb' ? 'tb' : key==='final' ? 'final' : 'ko';
/* Standard match settings (the organisers' usual setup). Ties that must end with a winner get extra time and penalties. */
function standardMatch(t, key){
  const base = {time:'10', extra:'OFF', pens:'OFF', subs:'6', windows:'3', condition:'EXCELLENT', injuries:'OFF'};
  if(key==='tb') return {...base, tiebreak:'MATCH', extra:'ON', pens:'ON'};
  const fmt = key==='final' ? finalFmt(t) : key==='ko' ? t.knockoutFormat : '';
  if(fmt==='single' || fmt==='bo3') return {...base, extra:'ON', pens:'ON'};
  return base;
}
function useStandardMatch(tid, key){
  const t = STORE.tournaments.find(x=>x.id===tid), m = standardMatch(t, key);
  document.querySelectorAll('[data-mf]').forEach(sel=>{ sel.value = m[sel.dataset.mf] || '' });
  document.querySelector('#modal .modal')?.dispatchEvent(new Event('change'));
}

/* ---------- Standard rules ----------
   Written once by the organisers; words in {braces} are filled in from the tournament, so the rules always match
   the groups, qualifiers and deadlines set at Start (and any later change to them). */
function standardRules(t, key){
  const two = t.knockoutFormat==='2leg', tbMatch = (tbMode(t) || (two ? 'MATCH' : ''))==='MATCH';
  if(key==='group'){
    if(t.format==='league') return [
      `Every player plays each opponent ${t.leagueRounds===2 ? 'twice (home and away)' : 'once'}.`,
      'All matches must be played by {groupDeadline}. Unplayed matches will count as 0–0 draws.',
      'If a player avoids a match on purpose, the opponent will get a 3–0 win.',
      'After each match, send a screenshot of the final score to the “Screenshots” topic in the players’ group.',
      'If a match disconnects, continue with the same score and remaining time.',
      'If you face lag or pass delay, send a screen recording to the admins as proof.'].join('\n');
    return [
      'There will be {groups} groups, and the top {qualify} players from each group will qualify for the knockout stage.',
      'Each player must play against every opponent in their group once.',
      'All matches must be played by {groupDeadline}. Unplayed matches will count as 0–0 draws.',
      'If a player avoids a match on purpose, the opponent will get a 3–0 win.',
      'After each match, send a screenshot of the final score to the “Screenshots” topic in the players’ group.',
      'If a match disconnects, continue with the same score and remaining time.',
      'If you face lag or pass delay, send a screen recording to the admins as proof.'].join('\n');
  }
  if(key==='ko'){
    const f = t.knockoutFormat;
    return [
      f==='2leg' ? 'Each round will be played over two legs. The player with the higher total score will qualify for the next round.'
        : f==='bo3' ? 'Each round is best of 3 matches. The first player to win 2 matches will qualify for the next round.'
        : 'Each round is a single match. The winner will qualify for the next round.',
      t.format==='group_knockout' ? (t.seeding==='random' ? 'Fixtures will be drawn at random, but players from the same group will not meet in the first round.' : 'Fixtures will be based on group positions ({koPairing}).') : '',
      'All matches must be played by the given deadline.',
      'After each match, send a screenshot of the final score to the “Knockout Round Screenshots” topic.',
      f==='2leg' ? (tbMatch ? 'If the total score of both legs is tied, a tie-breaker match will be played.' : 'If the total score of both legs is tied, penalties will decide it.') : '',
    ].filter(Boolean).join('\n');
  }
  if(key==='tb') return [
    'If the aggregate score is tied, play one tie-breaker match.',
    'Goals from previous legs will not count. The winner of the tie-breaker qualifies for the next round.',
    'Extra time and penalties must be enabled for the tie-breaker match.',
    'Submit the final score screenshots of all three matches together.'].join('\n');
  if(key==='final'){
    const f = finalFmt(t);
    return [
      f==='2leg' ? 'The final will be played over two legs. The player with the higher aggregate score will be crowned champion.'
        : f==='bo3' ? 'The final is best of 3 matches. The first player to win 2 matches will be crowned champion.'
        : 'The final is a single match. The winner will be crowned champion.',
      f==='2leg' ? (tbMatch ? 'If the aggregate score is tied, play one tie-breaker match to decide the champion.' : 'If the aggregate score is tied, penalties will decide the champion.') : '',
      t.thirdPlaceMatch ? 'The two semi-final losers play a 3rd place match with the same format.' : '',
      'The final must be completed by {finalDeadline}.'].filter(Boolean).join('\n');
  }
  return '';
}
/* Fills {groups}, {qualify}, deadlines… from the tournament. Lines about groups read sensibly before they are set. */
function koPairingText(t){ const q = t.qualifyPerGroup; return q===4 ? '1st vs 4th and 2nd vs 3rd' : q===2 ? 'group winners vs runners-up' : q===1 ? 'group winners against each other' : 'higher-placed players face lower-placed players' }
function fillRuleTokens(t, text){
  const q = t.qualifyPerGroup, set = t.groupsSetAtStart || t.groupsDrawn;
  const pairing = koPairingText(t);
  const fin = t.rules?.roundDeadlines?.Final;
  return String(text||'').split('\n').map(line=>{
    if(/\{(groups|qualify)\}/.test(line) && !set) return 'The number of groups and the players who qualify from each group will be announced when registration closes.';
    return line.replace(/\{groups\}/g, String(t.groups||'')).replace(/\{qualify\}/g, String(q||''))
      .replace(/\{groupDeadline\}/g, t.groupDeadline ? fmtDateTime(t.groupDeadline) : 'the deadline')
      .replace(/\{finalDeadline\}/g, fin ? fmtDateTime(fin) : 'the deadline')
      .replace(/\{koPairing\}/g, set ? pairing : 'set when the groups are drawn');
  }).join('\n');
}
/* The opposite of fillRuleTokens: the editor shows readable rules, and saving puts the live values back as
   {placeholders}, so a later change to groups or deadlines still updates the rules. */
function tokenizeRules(t, key, text){
  const known = new Map();
  [stageData(t, key).rules, standardRules(t, key)].forEach(src=>String(src||'').split('\n').forEach(l=>{ if(/\{\w+\}/.test(l)){ const k = fillRuleTokens(t, l).trim(); if(!known.has(k)) known.set(k, l.trim()) } }));
  const set = t.groupsSetAtStart || t.groupsDrawn, fin = t.rules?.roundDeadlines?.Final;
  return String(text||'').split('\n').map(line=>{
    const k = line.trim(); if(known.has(k)) return known.get(k);
    let x = line;
    if(t.groupDeadline) x = x.split(fmtDateTime(t.groupDeadline)).join('{groupDeadline}');
    if(fin) x = x.split(fmtDateTime(fin)).join('{finalDeadline}');
    if(set){
      if(t.groups) x = x.replace(new RegExp(`\\b${t.groups} groups\\b`), '{groups} groups');
      if(t.qualifyPerGroup) x = x.replace(new RegExp(`\\btop ${t.qualifyPerGroup}\\b`), 'top {qualify}');
      x = x.split(koPairingText(t)).join('{koPairing}');
    }
    return x;
  }).join('\n');
}
/* The rules of a stage as players read them (tokens filled in). */
const ruleTextOf = (t, key) => fillRuleTokens(t, stageData(t, key).rules);
/* Rules and settings a new tournament starts with. */
function defaultRulesFor(t){
  const r = {};
  if(t.format!=='single_elimination'){ r.groupRules = standardRules(t, 'group'); r.groupMatch = standardMatch(t, 'group') }
  if(t.format!=='league'){
    r.koRules = standardRules(t, 'ko'); r.finalRules = standardRules(t, 'final');
    r.koMatch = standardMatch(t, 'ko'); r.finalMatch = standardMatch(t, 'final');
    if(t.knockoutFormat==='2leg' || finalFmt(t)==='2leg'){ r.tbMatch = standardMatch(t, 'tb'); r.tbRules = standardRules({...t, rules:r}, 'tb') }
  }
  r.updatedAt = new Date().toISOString();
  return r;
}

function readMatchForm(){ const m = {}; document.querySelectorAll('[data-mf]').forEach(sel=>{ if(sel.value) m[sel.dataset.mf] = sel.value }); return m }

function generateRules(tid, key){
  const t = STORE.tournaments.find(x=>x.id===tid), ta = document.getElementById('rr_text');
  ta.value = fillRuleTokens(t, standardRules(t, key)); growText(ta);
  ta.dispatchEvent(new Event('input', {bubbles:true}));
}

function saveRules(tid, key, part, auto=false){
  if(!auto) AUTO.fn = null;
  const {all, t} = getT(tid);
  const r = {...(t.rules||{})};
  const pre = key==='group' ? 'group' : key==='final' ? 'final' : key==='tb' ? 'tb' : 'ko';
  if(part==='settings'){
    const match = readMatchForm();
    const custom = [...document.querySelectorAll('[data-cl]')].map(inp=>({label: inp.value.trim(), value: inp.parentElement.querySelector('[data-cv]').value.trim()})).filter(x=>x.label && x.value);
    if(key==='ko'){ const oldMode = r.koMatch?.tiebreak; if(oldMode && !r.tbMatch?.tiebreak) match.tiebreak = oldMode }
    if(key==='tb' && r.koMatch && r.koMatch.tiebreak){ r.koMatch = {...r.koMatch}; delete r.koMatch.tiebreak }
    r[pre+'Match'] = match; r[pre+'Settings'] = custom;
  } else {
    r[pre+'Rules'] = tokenizeRules(t, key, document.getElementById('rr_text').value.trim());
  }
  r.updatedAt = new Date().toISOString();
  t.rules = r;
  DB.set('tournaments', all);
  if(auto){ rerender(); return true }
  closeModal(); currentTab = 'tab-rules'; rerender();
  toast(part==='settings' ? 'Match settings saved' : 'Rules saved');
}

/* Export pages in a 5:4 shape (1500 × 1200). */
const X54 = {w:1500, h:1200};
function exportRulesSheet(tid, key){
  if(!isAdmin()){ toast('Only organisers can export', true); return }
  const t = STORE.tournaments.find(x=>x.id===tid);
  const secs = ruleSections(t).filter(s=>!key || s.id===key).filter(s=>key || secHasContent(t, s));
  if(!secs.length){ toast('Nothing to export yet', true); return }
  // One 5:4 page per stage: rules on the left, match settings and deadlines on the right.
  const pages = secs.map((sec, i)=>{
    const dlBits = [];
    if(sec.key==='group' && t.groupDeadline) dlBits.push(`${t.format==='league'?'League':'Group stage'} deadline ${fmtDateTime(t.groupDeadline)}`);
    if(sec.key==='ko'){ const fin = (t.rules?.roundDeadlines||{})['Final']; if(fin) dlBits.push(`Final by ${fmtDateTime(fin)}`) }
    if(sec.key==='tb') dlBits.push('Used when a 2-leg tie is level on aggregate');
    if(sec.key==='final'){ const fin = (t.rules?.roundDeadlines||{})['Final']; dlBits.push(koLabel(finalFmt(t))); if(fin) dlBits.push(`Final by ${fmtDateTime(fin)}`) }
    return `<div class="x54 x54-rules">${sheetHeader(t, t.name, [sec.part ? secLabel(sec) : `${sec.title} · Rules &amp; match settings`, ...dlBits].join(' · '))}${rulesSectionHTML(t, sec, false)}${sheetFoot(i+1, secs.length)}</div>`;
  });
  return renderSheets(pages, X54.w, `${slug(t.name)}_${key ? slug(secLabel(secs[0])) + '_' : ''}rules`);
}

/* =========================
   HALL OF FAME
   ========================= */
const HOF_TYPES = {
  champion:{label:'Champion', medal:'1', cls:'gold'},
  runner_up:{label:'Runner-up', medal:'2', cls:'silver'},
  third:{label:'Third place', medal:'3', cls:'bronze'},
  award:{label:'Award', medal:'', cls:'award'}
};
const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
/* Placement badge used across the app: a metallic disc (gold, silver, bronze, or purple for awards)
   with the place number in the display font. Same look as the leaderboard position badges. */
const STAR_SVG = ic('star',13);
/* Numbers inside medals and badges are drawn as shapes (from the badge's own font), not typed text, so they sit
   exactly in the middle of the circle on every phone and in every export. Typed text is placed by each browser's
   font metrics and came out several pixels high on some phones. */
const DIGIT_GLYPHS = {"inter":{"upm":2048,"g":{"0":{"d":"M708 -20Q511 -20 371.5 71.0Q232 162 157.0 332.5Q82 503 82 744Q82 985 157.0 1156.5Q232 1328 371.5 1419.0Q511 1510 708 1510Q905 1510 1045.5 1418.5Q1186 1327 1260.0 1156.0Q1334 985 1334 744Q1334 503 1260.0 332.5Q1186 162 1046.0 71.0Q906 -20 708 -20ZM708 269Q793 269 851.5 324.0Q910 379 940.5 485.0Q971 591 971 744Q971 898 940.5 1004.5Q910 1111 851.5 1167.0Q793 1223 709 1223Q624 1223 565.5 1167.0Q507 1111 476.5 1004.5Q446 898 446 744Q446 591 476.0 485.0Q506 379 565.0 324.0Q624 269 708 269Z","adv":1417,"b":[82,-20,1334,1510]},"1":{"d":"M788 1490V0H436V1183H426L91 952V1262L423 1490Z","adv":904,"b":[91,0,788,1490]},"2":{"d":"M111 0V253L653 732Q715 788 758.5 835.5Q802 883 825.0 930.0Q848 977 848 1034Q848 1096 820.5 1140.5Q793 1185 745.5 1209.0Q698 1233 636 1233Q573 1233 526.0 1208.0Q479 1183 453.0 1135.0Q427 1087 427 1019H91Q91 1170 159.5 1280.0Q228 1390 351.0 1450.0Q474 1510 637 1510Q805 1510 929.5 1453.5Q1054 1397 1122.0 1295.5Q1190 1194 1190 1061Q1190 976 1156.5 893.5Q1123 811 1035.5 709.0Q948 607 786 467L601 295V285H1209V0Z","adv":1306,"b":[91,0,1209,1510]},"3":{"d":"M669 -20Q500 -20 369.5 38.0Q239 96 164.0 198.5Q89 301 88 435H442Q444 386 474.0 348.0Q504 310 555.5 289.0Q607 268 672 268Q737 268 786.5 291.0Q836 314 864.0 354.5Q892 395 892 449Q892 503 861.5 544.0Q831 585 774.5 608.5Q718 632 642 632H497V884H642Q708 884 759.0 907.0Q810 930 838.5 969.5Q867 1009 867 1062Q867 1113 842.5 1151.5Q818 1190 774.5 1211.5Q731 1233 673 1233Q612 1233 563.0 1211.5Q514 1190 485.0 1152.0Q456 1114 456 1061H117Q118 1193 190.5 1294.5Q263 1396 388.5 1453.0Q514 1510 674 1510Q832 1510 953.0 1454.0Q1074 1398 1141.0 1301.5Q1208 1205 1208 1084Q1208 960 1126.5 877.5Q1045 795 916 776V765Q1030 752 1107.0 705.5Q1184 659 1223.0 586.5Q1262 514 1262 422Q1262 294 1186.5 193.5Q1111 93 977.0 36.5Q843 -20 669 -20Z","adv":1345,"b":[88,-20,1262,1510]},"4":{"d":"M93 249V525L705 1490H949V1114H807L444 540V528H1329V249ZM811 0V333L819 455V1490H1150V0Z","adv":1410,"b":[93,0,1329,1490]},"5":{"d":"M642 -20Q479 -20 353.0 38.5Q227 97 154.5 199.5Q82 302 79 435H423Q424 381 454.0 339.5Q484 298 533.5 275.5Q583 253 642 253Q710 253 762.5 283.0Q815 313 844.5 367.5Q874 422 874 494Q874 567 844.0 622.0Q814 677 761.0 707.5Q708 738 639 738Q573 738 515.0 709.0Q457 680 427 631L114 690L179 1490H1129V1204H470L436 850H444Q482 911 564.0 950.0Q646 989 750 989Q850 989 935.0 953.5Q1020 918 1083.0 853.0Q1146 788 1180.5 699.0Q1215 610 1215 503Q1215 350 1143.5 232.0Q1072 114 943.0 47.0Q814 -20 642 -20Z","adv":1298,"b":[79,-20,1215,1490]},"6":{"d":"M699 -20Q578 -20 467.0 19.5Q356 59 269.5 145.5Q183 232 132.5 373.5Q82 515 82 718Q82 903 126.0 1049.5Q170 1196 252.5 1299.0Q335 1402 450.0 1456.0Q565 1510 706 1510Q862 1510 980.5 1449.5Q1099 1389 1171.0 1287.5Q1243 1186 1256 1061H909Q893 1133 838.0 1170.5Q783 1208 706 1208Q614 1208 553.0 1154.0Q492 1100 461.5 1001.5Q431 903 431 768H440Q472 835 528.5 883.0Q585 931 660.0 956.5Q735 982 817 982Q951 982 1053.5 920.5Q1156 859 1214.5 751.0Q1273 643 1273 505Q1273 350 1200.0 231.5Q1127 113 998.0 46.5Q869 -20 699 -20ZM696 253Q764 253 816.5 284.5Q869 316 900.0 370.5Q931 425 931 494Q931 562 900.5 616.5Q870 671 817.5 702.5Q765 734 697 734Q648 734 605.5 715.5Q563 697 531.0 664.0Q499 631 481.5 587.5Q464 544 464 493Q464 426 494.0 371.5Q524 317 577.0 285.0Q630 253 696 253Z","adv":1355,"b":[82,-20,1273,1510]},"7":{"d":"M168 0 771 1195V1204H66V1490H1138V1201L532 0Z","adv":1204,"b":[66,0,1138,1490]},"8":{"d":"M679 -20Q506 -20 371.5 35.5Q237 91 159.5 186.5Q82 282 82 402Q82 495 126.5 572.0Q171 649 246.5 701.0Q322 753 415 768V777Q293 802 214.5 893.5Q136 985 136 1108Q136 1224 206.5 1314.5Q277 1405 400.0 1457.5Q523 1510 679 1510Q836 1510 959.0 1457.5Q1082 1405 1153.0 1314.0Q1224 1223 1224 1108Q1224 985 1145.0 893.5Q1066 802 945 777V768Q1038 753 1113.5 701.0Q1189 649 1233.5 572.0Q1278 495 1278 402Q1278 282 1200.5 186.5Q1123 91 988.0 35.5Q853 -20 679 -20ZM679 231Q747 231 798.0 256.5Q849 282 878.0 327.5Q907 373 907 432Q907 491 877.5 536.0Q848 581 797.0 607.5Q746 634 679 634Q614 634 563.0 608.0Q512 582 482.5 536.5Q453 491 453 432Q453 373 481.5 328.0Q510 283 561.5 257.0Q613 231 679 231ZM679 884Q737 884 781.5 908.0Q826 932 852.0 973.5Q878 1015 878 1068Q878 1122 852.5 1162.5Q827 1203 782.5 1226.0Q738 1249 679 1249Q622 1249 577.0 1226.0Q532 1203 507.0 1162.5Q482 1122 482 1068Q482 1015 507.0 973.5Q532 932 577.0 908.0Q622 884 679 884Z","adv":1360,"b":[82,-20,1278,1510]},"9":{"d":"M649 -23Q494 -23 375.0 38.0Q256 99 184.5 202.0Q113 305 99 430H447Q463 358 517.5 318.5Q572 279 649 279Q741 279 802.5 333.5Q864 388 894.0 488.0Q924 588 924 722H915Q885 656 827.5 608.0Q770 560 696.0 534.5Q622 509 539 509Q405 509 302.0 570.5Q199 632 140.5 740.0Q82 848 82 986Q82 1141 155.0 1260.5Q228 1380 357.5 1447.0Q487 1514 657 1513Q779 1513 889.5 1473.0Q1000 1433 1086.0 1346.0Q1172 1259 1222.5 1117.5Q1273 976 1273 772Q1273 587 1229.0 440.0Q1185 293 1103.0 189.5Q1021 86 906.0 31.5Q791 -23 649 -23ZM658 757Q708 757 751.0 775.5Q794 794 825.5 827.0Q857 860 874.5 903.5Q892 947 892 998Q892 1065 862.0 1119.0Q832 1173 779.5 1205.0Q727 1237 659 1237Q593 1237 539.5 1205.5Q486 1174 455.5 1119.5Q425 1065 425 997Q425 928 455.5 874.0Q486 820 538.5 788.5Q591 757 658 757Z","adv":1355,"b":[82,-23,1273,1513]},"=":{"d":"M185 706V992H1220V706ZM185 208V495H1220V208Z","adv":1404,"b":[185,208,1220,992]}}},"barlow":{"upm":1000,"g":{"0":{"d":"M23 199V501Q23 596 79.0 654.0Q135 712 228 712Q321 712 377.0 654.0Q433 596 433 501V199Q433 104 377.0 46.0Q321 -12 228 -12Q135 -12 79.0 46.0Q23 104 23 199ZM267 189V511Q267 537 256.5 553.0Q246 569 228 569Q210 569 199.5 553.0Q189 537 189 511V189Q189 163 199.5 147.0Q210 131 228 131Q246 131 256.5 147.0Q267 163 267 189Z","adv":456,"b":[23,-12,433,712]},"1":{"d":"M109 700H255Q260 700 263.5 696.5Q267 693 267 688V12Q267 7 263.5 3.5Q260 0 255 0H113Q108 0 104.5 3.5Q101 7 101 12V539Q101 544 96 544L22 540Q10 540 10 551L8 657Q8 667 18 670L94 697Q102 700 109 700Z","adv":294,"b":[8,0,267,700]},"2":{"d":"M226 142H426Q431 142 434.5 138.5Q438 135 438 130V12Q438 7 434.5 3.5Q431 0 426 0H34Q29 0 25.5 3.5Q22 7 22 12V134Q22 141 27 149Q24 145 79 210Q117 255 153.0 299.5Q189 344 212 378Q262 455 262 510Q262 538 251.5 552.0Q241 566 224 566Q207 566 196.5 552.0Q186 538 187 516V473Q187 468 183.5 464.5Q180 461 175 461H31Q26 461 22.5 464.5Q19 468 19 473V523Q24 606 83.0 657.0Q142 708 232 708Q290 708 335.0 683.0Q380 658 405.0 613.0Q430 568 430 509Q430 456 413.5 410.5Q397 365 360 313Q330 270 263 195L223 148Q221 146 222.0 144.0Q223 142 226 142Z","adv":451,"b":[19,0,438,708]},"3":{"d":"M422 225Q422 202 420 160Q416 84 363.0 38.0Q310 -8 224 -8Q165 -8 119.0 13.5Q73 35 47.0 74.0Q21 113 20 163Q18 197 18 216Q18 228 30 228H172Q184 228 184 216Q184 202 186 180Q188 159 198.0 147.0Q208 135 224 135Q240 135 250.5 146.5Q261 158 263 178Q264 200 264 243Q264 287 262 307Q261 326 250.5 337.5Q240 349 224 349Q208 349 190 333Q186 329 182 329Q179 329 173 333L100 409Q96 415 96 418Q96 422 100 426L218 553Q222 559 216 559H44Q39 559 35.5 562.5Q32 566 32 571V688Q32 693 35.5 696.5Q39 700 44 700H409Q414 700 417.5 696.5Q421 693 421 688V567Q421 559 415 553L307 428Q303 422 309 422Q354 419 385.0 380.0Q416 341 419 286Q422 256 422 225Z","adv":446,"b":[18,-8,422,700]},"4":{"d":"M498 310V184Q498 179 494.5 175.5Q491 172 486 172H453Q448 172 448 167V12Q448 7 444.5 3.5Q441 0 436 0H294Q289 0 285.5 3.5Q282 7 282 12V167Q282 172 277 172H23Q18 172 14.5 175.5Q11 179 11 184V284Q11 292 13 298L141 690Q144 700 154 700H306Q312 700 315.0 696.0Q318 692 316 686L205 328Q204 322 209 322H277Q282 322 282 327V413Q282 418 285.5 421.5Q289 425 294 425H436Q441 425 444.5 421.5Q448 418 448 413V327Q448 322 453 322H486Q491 322 494.5 318.5Q498 315 498 310Z","adv":508,"b":[11,0,498,700]},"5":{"d":"M431 220Q431 182 430 163Q429 83 374.0 37.5Q319 -8 227 -8Q142 -8 89.5 33.5Q37 75 27 158L25 186Q25 198 37 198H179Q190 198 191 189V183L193 172Q198 134 227 134Q243 134 252.5 144.5Q262 155 264 175Q265 189 265 220Q265 248 263 259Q261 277 251.5 288.0Q242 299 227 299Q214 299 204.5 292.5Q195 286 192 275Q189 264 179 264H36Q31 264 27.5 267.5Q24 271 24 276V688Q24 693 27.5 696.5Q31 700 36 700H415Q420 700 423.5 696.5Q427 693 427 688V570Q427 565 423.5 561.5Q420 558 415 558H195Q190 558 190 553V412Q190 409 192.0 408.5Q194 408 196 410Q231 442 280 442Q348 442 388.0 396.0Q428 350 429 269Q431 254 431 220Z","adv":450,"b":[24,-8,431,700]},"6":{"d":"M432 220V165Q431 83 376.0 37.5Q321 -8 229 -8Q143 -8 89.5 34.0Q36 76 29 158Q26 179 26 205L24 527Q23 610 78.5 659.0Q134 708 226 708Q313 708 368.0 659.0Q423 610 423 527V490Q423 485 419.5 481.5Q416 478 411 478H269Q264 478 260.5 481.5Q257 485 257 490V516Q257 536 247.5 549.0Q238 562 226 562Q210 562 200.5 549.0Q191 536 191 516V418Q191 415 193.0 414.5Q195 414 197 416Q233 445 274 445Q345 445 387.0 397.5Q429 350 431 268Q432 253 432 220ZM264 232 262 285Q260 303 251.0 314.0Q242 325 228 325Q213 325 203.5 314.0Q194 303 192 284Q191 259 191 232Q191 201 192 176Q194 156 203.0 145.0Q212 134 228 134Q243 134 252.0 145.5Q261 157 263 177Q264 202 264 232Z","adv":451,"b":[24,-8,432,708]},"7":{"d":"M76 14 237 552Q239 558 233 558H148Q143 558 143 553V519Q143 514 139.5 510.5Q136 507 131 507H21Q16 507 12.5 510.5Q9 514 9 519L10 688Q10 693 13.5 696.5Q17 700 22 700H402Q407 700 410.5 696.5Q414 693 414 688V565Q414 561 412 551L249 10Q246 0 236 0H86Q80 0 77.0 4.0Q74 8 76 14Z","adv":422,"b":[9,0,414,700]},"8":{"d":"M356 360Q390 339 406 301Q424 255 424 205Q424 157 407 114Q385 58 336.0 25.0Q287 -8 223 -8Q159 -8 110.0 24.5Q61 57 38 114Q23 156 23 205Q23 260 39 299Q54 338 90 359Q96 362 90 366Q56 388 40 427Q23 465 23 516Q23 569 40 606Q62 656 110.5 685.0Q159 714 223 714Q285 714 333.5 686.5Q382 659 405 606Q424 565 424 516Q424 467 406 428Q390 390 355 367Q351 363 356 360ZM186 500Q186 482 189 465Q191 446 200.5 435.0Q210 424 223 424Q237 424 246.5 435.0Q256 446 258 466Q260 486 260 499Q260 518 257 531Q255 550 246.0 561.0Q237 572 223 572Q209 572 200.0 561.0Q191 550 189 531Q186 516 186 500ZM260 215Q260 237 257 255Q256 275 246.5 286.5Q237 298 223 298Q209 298 199.5 286.0Q190 274 188 254Q186 232 186 218Q186 204 188 180Q189 159 199.0 146.5Q209 134 223 134Q238 134 247.5 146.5Q257 159 259 180Q260 191 260 215Z","adv":446,"b":[23,-8,424,714]},"9":{"d":"M220 -8Q133 -8 78.0 41.5Q23 91 23 174V210Q23 215 26.5 218.5Q30 222 35 222H177Q182 222 185.5 218.5Q189 215 189 210V185Q189 165 198.5 151.5Q208 138 220 138Q236 138 245.5 151.0Q255 164 255 185V281Q255 284 253.0 284.5Q251 285 249 283Q214 255 172 255Q101 255 59.0 303.0Q17 351 15 432Q14 447 14 481Q14 517 15 535Q16 617 71.0 662.5Q126 708 218 708Q304 708 357.0 666.5Q410 625 418 542Q421 500 421 495L422 174Q423 91 367.5 41.5Q312 -8 220 -8ZM254 416 255 468Q255 499 254 524Q252 544 243.0 555.5Q234 567 219 567Q204 567 194.0 555.0Q184 543 183 523L182 468L184 416Q186 397 195.0 386.5Q204 376 219 376Q234 376 243.0 386.5Q252 397 254 416Z","adv":446,"b":[14,-8,422,708]},"=":{"d":"M21 348V448Q21 453 24.5 456.5Q28 460 33 460H404Q409 460 412.5 456.5Q416 453 416 448V348Q416 343 412.5 339.5Q409 336 404 336H33Q28 336 24.5 339.5Q21 343 21 348ZM21 171V271Q21 276 24.5 279.5Q28 283 33 283H404Q409 283 412.5 279.5Q416 276 416 271V171Q416 166 412.5 162.5Q409 159 404 159H33Q28 159 24.5 162.5Q21 166 21 171Z","adv":437,"b":[21,159,416,460]}}}};
function digitSVG(text, font='inter'){
  const F = DIGIT_GLYPHS[font], s = String(text);
  if(!F || !s || [...s].some(ch=>!F.g[ch])) return esc(s);
  let x = 0, x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity; const parts = [];
  for(const ch of s){
    const g = F.g[ch], [bx0, by0, bx1, by1] = g.b;
    x0 = Math.min(x0, x+bx0); x1 = Math.max(x1, x+bx1); y0 = Math.min(y0, by0); y1 = Math.max(y1, by1);
    parts.push(`<path transform="translate(${x} 0) scale(1 -1)" d="${g.d}"/>`);
    x += g.adv;
  }
  const w = x1-x0, h = y1-y0;
  return `<svg class="dg" viewBox="${x0} ${-y1} ${w} ${h}" style="height:${(h/F.upm).toFixed(3)}em;width:${(w/F.upm).toFixed(3)}em" fill="currentColor" aria-hidden="true">${parts.join('')}</svg>`;
}
function medalHTML(cls, label, size=32){
  const name = HOF_TYPES[cls==='gold'?'champion':cls==='silver'?'runner_up':cls==='bronze'?'third':'award']?.label || '';
  return `<span class="rk rk-${cls} rk-sz" style="--s:${size}px" role="img" aria-label="${esc(name)}">${cls==='award' ? STAR_SVG : digitSVG(label)}</span>`;
}
function hofMedal(type, size){ const t = HOF_TYPES[type] || HOF_TYPES.award; return medalHTML(t.cls, t.medal, size) }
let hofFilter = {org:'ours', player:'all', year:'all'};
/* The two halves of the Hall of Fame. */
const HOF_SIDES = {ours:'MG Hall of Fame', other:'National Achievements'};
/* Friendlies (against other communities) count with the national achievements. */
function hofIsFriendly(h){ if(h.friendly) return true; const t = h.sourceId && STORE.tournaments.find(x=>x.id===h.sourceId); return !!(t && isFriendly(t)) }
const hofSideOf = h => h.organizer==='other' || hofIsFriendly(h) ? 'other' : 'ours';

function hofPlayer(h){ return h.playerId ? (STORE.players.find(p=>p.id===h.playerId) || {name: h.playerName || 'Unknown player'}) : {name: h.playerName || 'Unknown player'} }
function hofTitle(h){ return h.type==='award' ? (h.title || 'Award') : (h.title || HOF_TYPES[h.type]?.label || 'Achievement') }
function hofDate(h){ if(!h.date) return ''; const [y,m] = String(h.date).split('-'); return m ? `${MONTHS[+m-1]||''} ${y}` : y }
// Short name for the community as an organiser in the Hall of Fame.
const HOF_OUR_ORG = 'MG';
function hofOrg(h){ return h.organizer==='other' ? (h.organizerName || 'Other organiser') : HOF_OUR_ORG }
function hofKey(h){ return h.playerId || 'name:'+String(h.playerName||'').toLowerCase() }
const HOF_ICON = {gold:ic('trophy',20)};
function hofBadge(h){
  const t = HOF_TYPES[h.type] || HOF_TYPES.award;
  return `<span class="hf-badge ${t.cls}" role="img" aria-label="${esc(hofTitle(h))}">${t.cls==='gold' ? HOF_ICON.gold : t.cls==='award' ? STAR_SVG : digitSVG(t.medal, 'barlow')}</span>`;
}

function hofRow(h){
  const p = hofPlayer(h);
  return `<div class="row-grid hof-row">
    ${hofBadge(h)}
    ${hofAvatar(h, 30)}
    <span class="row-stack"><b>${esc(p.name)}</b><span>${esc(h.tournament || hofTitle(h))}</span></span>
    <span class="row-date">${esc(hofDate(h)) || '—'}</span>
  </div>`;
}

const EDIT_SVG = ic('square-pen',17);
const TRASH_SVG = ic('trash-2',17);
/* One Hall of Fame line: result badge, player, tournament (national ones show who organised it), month. */
function hofItem(h, admin){
  const t = HOF_TYPES[h.type] || HOF_TYPES.award, p = hofPlayer(h);
  const org = h.organizer==='other' && h.organizerName ? `<span class="hf-orgchip">${esc(String(h.organizerName).trim().toUpperCase())}</span>` : hofIsFriendly(h) ? '<span class="hf-orgchip">FRIENDLY</span>' : '';
  const team = hofIsTeam(h);
  return `<div class="hf-row ${t.cls}">
    ${hofBadge(h)}
    <span class="hf-p">${hofAvatar(h, 30)}<b>${esc(p.name)}</b>${team ? hofMembersHTML(h, 20) : ''}</span>
    <span class="hf-t"><span class="hf-tn">${esc(h.tournament || hofTitle(h))}</span><span class="hf-meta">${org}<span class="hf-when">${h.live ? 'Live' : esc(hofDate(h) || '')}</span></span>${h.note ? `<small>${esc(h.note)}</small>` : ''}</span>
    <span class="hf-d">${h.live ? '<span class="hof-live">Live</span>' : esc(hofDate(h) || '—')}</span>
    ${admin && !h.auto ? `<span class="hf-actions no-export">
      ${team ? '' : `<button type="button" class="btn btn-ghost btn-icon" onclick="openHofModal('${h.id}')" aria-label="Edit achievement">${EDIT_SVG}</button>`}
      <button type="button" class="btn btn-ghost btn-icon" style="color:var(--danger-ink)" onclick="deleteHof('${h.id}')" aria-label="Delete achievement">${TRASH_SVG}</button>
    </span>` : admin ? '<span></span>' : ''}
  </div>`;
}
const HOF_KEY_HTML = () => `<div class="hf-key">${hofBadge({type:'champion'})}<span>Champion</span>${hofBadge({type:'runner_up'})}<span>Runner-up</span>${hofBadge({type:'third'})}<span>Third place</span></div>`;

function hofFiltered(){
  return hofAll().filter(h=>
    (hofFilter.org==='all' || hofSideOf(h)===hofFilter.org) &&
    (hofFilter.year==='all' || hofYearOf(h)===hofFilter.year) &&
    (hofFilter.player==='all' || hofKey(h)===hofFilter.player));
}

function renderHallOfFame(bodyOnly){
  if(!bodyOnly) setHeader('Community', 'Hall of Fame');
  const admin = isAdmin();
  const all = hofAll();
  if(!HOF_SIDES[hofFilter.org]) hofFilter.org = 'ours';
  const side = all.filter(h=>hofSideOf(h)===hofFilter.org);
  const years = [...new Set(side.map(hofYearOf).filter(Boolean))].sort().reverse();
  if(hofFilter.year!=='all' && !years.includes(hofFilter.year)) hofFilter.year = 'all';
  const inView = side.filter(h=>hofFilter.year==='all' || hofYearOf(h)===hofFilter.year);
  const tally = hofTally(inView), ranked = hofRanked(tally);
  const playerOpts = Object.values(hofTally(side)).map(t=>({key:t.key, name:hofPlayer(t.h).name})).sort((a,b)=>a.name.localeCompare(b.name));
  if(hofFilter.player!=='all' && !playerOpts.some(o=>o.key===hofFilter.player)) hofFilter.player = 'all';
  const list = hofFiltered();
  const byYear = {};
  list.forEach(h=>{ const y = hofYearOf(h) || 'Undated'; (byYear[y] = byYear[y] || []).push(h) });
  const ys = Object.keys(byYear).sort((a,b)=> a==='Undated' ? 1 : b==='Undated' ? -1 : b.localeCompare(a));
  const completedWithPlacings = STORE.tournaments.filter(t=>t.status==='completed' && !isFriendly(t) && (t.champion||t.runnerUp||t.thirdPlace));
  const titles = k => all.filter(h=>hofSideOf(h)===k && h.type==='champion').length;
  const sideName = HOF_SIDES[hofFilter.org];

  const html = `
    <section class="hof-hero ${STORE.hofcover?.image?'has-cover':''}" ${cssUrl(STORE.hofcover?.image) ? `style="--cover:${cssUrl(STORE.hofcover.image)}"` : ''}>
      ${admin ? `<div class="hero-edit-row"><button type="button" class="hero-edit" onclick="openPicModal('hofcover')">${ICON.image}<span>${STORE.hofcover?.image?'Change picture':'Add picture'}</span></button><button type="button" class="hero-edit" onclick="openHofTrophyModal()">${ic('trophy',16)}<span>${STORE.hofcover?.trophy?'Change trophy':'Trophy picture'}</span></button></div>` : ''}
      ${hofEmblemHTML()}
      <div class="hof-hero-text">
        <div class="hof-hero-title">Hall of Fame</div>
        <div class="hof-hero-sub">Trophies won by our players in MG tournaments and in national tournaments.</div>
      </div>
      <div class="hof-hero-stats">
        <div><b>${titles('ours')}</b><span>MG titles</span></div>
        <div><b>${titles('other')}</b><span>National titles</span></div>
      </div>
    </section>
    <div id="hofBody">
    <div class="hf-tabs" role="tablist">
      ${Object.entries(HOF_SIDES).map(([k, label])=>{ const n = all.filter(h=>hofSideOf(h)===k).length; return `<button type="button" role="tab" class="hf-tab ${hofFilter.org===k?'on':''}" aria-selected="${hofFilter.org===k}" onclick="setHofSide('${k}')"><b>${label}</b><span>${n} achievement${n===1?'':'s'}</span></button>` }).join('')}
    </div>

    <div class="hf-bar">
      <div class="hf-years" role="group" aria-label="Year">
        ${[['all','All years'], ...years.map(y=>[y,y])].map(([v,l])=>`<button type="button" class="hf-year-btn ${hofFilter.year===v?'on':''}" aria-pressed="${hofFilter.year===v}" onclick="setHofFilter('year','${v}')">${l}</button>`).join('')}
      </div>
      <div class="hf-bar-end">
        <select class="form-select hof-player-select" aria-label="Filter by player" onchange="setHofFilter('player', this.value)">
          <option value="all">All players</option>
          ${playerOpts.map(o=>`<option value="${esc(o.key)}" ${hofFilter.player===o.key?'selected':''}>${esc(o.name)}</option>`).join('')}
        </select>
        ${admin && hofAll().some(h=>!h.live) ? `<button type="button" class="btn btn-secondary" onclick="exportHof('hof')">${ICON_DL}<span>Export</span></button>` : ''}
        ${admin && completedWithPlacings.length ? `<button type="button" class="btn btn-secondary" onclick="importHofFromTournaments()">Import</button>` : ''}
        ${admin ? `<button type="button" class="btn btn-primary" onclick="openHofModal()">${ICON.plus} Add</button>` : ''}
      </div>
    </div>

    ${ranked.length ? `<section class="card hf-top">
      <div class="card-head" style="margin:0"><div><h2 class="card-title">Honours table${hofFilter.year!=='all' ? ` in ${esc(hofFilter.year)}` : ''}</h2><p class="hf-hint">Tap a player to see only their trophies</p></div>${admin ? `<button type="button" class="btn-icon-square" onclick="exportHof('titles')" aria-label="Export the honours table (image or PDF)" title="Export the honours table (image or PDF)">${ICON_DL}</button>` : ''}</div>
      <div class="decorated">
        ${ranked.slice(0,6).map(t=>{ const p = hofPlayer(t.h); return `
          <button type="button" class="decorated-item ${hofFilter.player===t.key?'active':''}" data-key="${esc(hofFilter.player===t.key?'all':t.key)}" onclick="setHofFilter('player', this.dataset.key)" aria-pressed="${hofFilter.player===t.key}">
            ${rankBadge(t.rank, MEDAL_BY_RANK[t.rank], t.tied)}${renderAvatar(p,36)}
            <span class="grow"><b>${esc(p.name)}</b><span class="decorated-counts">${decoratedCounts(t)}</span></span>
          </button>`}).join('')}
      </div>
    </section>` : ''}

    <div id="hofList" class="hf-list">
    ${list.length===0 ? `<div class="card empty"><div class="empty-title">${all.length ? 'No achievements here yet' : 'The Hall of Fame is empty'}</div><div class="text-sm">${all.length ? 'Try another year or player.' : admin ? 'Add the first achievement, or import champions from tournaments already finished in this app.' : 'Achievements appear here once the organisers add them.'}</div></div>` :
      HOF_KEY_HTML() + ys.map(y=>`<section class="hf-year"><h3 class="hf-year-h">${esc(y)}<span>${hofYearCount(byYear[y])}</span></h3><div class="hf-table ${admin?'is-admin':''}">${byYear[y].map(h=>hofItem(h, admin)).join('')}</div></section>`).join('')}
    </div>
    </div>`;
  const main = document.getElementById('main'), body = document.getElementById('hofBody');
  if(bodyOnly && body){
    // Switching MG / National, the year or the player: only the part below the header changes.
    const tmp = document.createElement('div'); tmp.innerHTML = html;
    const fresh = tmp.querySelector('#hofBody');
    body.replaceWith(fresh); softIn(fresh.querySelector('#hofList') || fresh);
    return;
  }
  main.innerHTML = html;
  setTimeout(()=>{ if(typeof mountHof3D==='function') mountHof3D() }, 0);
}
function setHofSide(k){ hofFilter = {org:k, player:'all', year:'all'}; renderHallOfFame(true) }

/* Most decorated: titles first, then runner-up, third place and awards. */
function hofTally(all){
  const tally = {};
  all.filter(h=>!h.team).forEach(h=>{ const k = hofKey(h); const t = tally[k] = tally[k] || {key:k, h, champion:0, runner_up:0, third:0, award:0, total:0}; t[h.type in t ? h.type : 'award']++; t.total++ });
  return tally;
}
function hofRanked(tally){
  const list = Object.values(tally).sort((a,b)=> b.champion-a.champion || b.runner_up-a.runner_up || b.third-a.third || b.award-a.award || hofPlayer(a.h).name.localeCompare(hofPlayer(b.h).name));
  // Players with exactly the same record share the position (1, 2, 2, 2, 5 …).
  const same = (a,b) => a.champion===b.champion && a.runner_up===b.runner_up && a.third===b.third && a.award===b.award;
  list.forEach((x,i)=>{ x.rank = i && same(x, list[i-1]) ? list[i-1].rank : i+1 });
  list.forEach((x,i)=>{ x.tied = (i>0 && list[i-1].rank===x.rank) || (i<list.length-1 && list[i+1].rank===x.rank) });
  return list;
}
function decoratedCounts(t){
  const n = (k, one, many) => `${k} ${k===1 ? one : many}`;
  return `${t.champion?`<i class="gold">${n(t.champion,'title','titles')}</i>`:''}${t.runner_up?`<i class="silver">${n(t.runner_up,'runner-up','runner-ups')}</i>`:''}${t.third?`<i class="bronze">${n(t.third,'third place','third places')}</i>`:''}${t.award?`<i class="award">${n(t.award,'award','awards')}</i>`:''}`;
}
function hofYearCount(list){
  const c = list.filter(h=>h.type==='champion').length, o = list.length - c;
  return [c ? `${c} title${c===1?'':'s'}` : '', o ? `${o} podium${o===1?'':'s'}` : ''].filter(Boolean).join(' · ');
}
const DEC_PER_PAGE = 14;
function exportDecoratedSheet(){
  EXPORT_CTX.scopes = [{id:'view', label:HOF_SIDES[hofFilter.org] || 'This list'}, {id:'both', label:'MG + National'}];
  const ranked = hofRanked(hofTally(hofAll()));
  if(!ranked.length){ toast('Nothing to export yet', true); return }
  const parts = chunk(ranked, DEC_PER_PAGE);
  const cell = (n, cls) => n ? `<span class="dec-n ${cls}">${n}</span>` : `<span class="dec-0">–</span>`;
  const pages = parts.map((part, i)=> sheetHeader(null, 'Most Decorated Players', `Hall of Fame · ${ranked.length} player${ranked.length===1?'':'s'}${parts.length>1?` · Page ${i+1} of ${parts.length}`:''} · ${fmtDate(new Date())}`)
    + `<div class="xs-card"><table class="lbx dec-table">
      <thead><tr><th>#</th><th class="l">Player</th><th>${medalHTML('gold','1',20)}<span>Champion</span></th><th>${medalHTML('silver','2',20)}<span>Runner-up</span></th><th>${medalHTML('bronze','3',20)}<span>Third</span></th><th>Awards</th><th>Total</th></tr></thead>
      <tbody>${part.map(t=>{ const p = hofPlayer(t.h); return `<tr class="${t.rank<=3?'top':''}">
        <td>${rankBadge(t.rank, MEDAL_BY_RANK[t.rank], t.tied)}</td>
        <td class="l"><span class="who">${renderAvatar(p, 34)}<span>${esc(p.name)}</span></span></td>
        <td>${cell(t.champion,'gold')}</td><td>${cell(t.runner_up,'silver')}</td><td>${cell(t.third,'bronze')}</td><td>${cell(t.award,'award')}</td>
        <td><span class="lbx-pts">${t.total}</span></td></tr>` }).join('')}</tbody></table></div>`
    + `<div class="xs-points">Ranked by titles, then runner-up finishes, third places and awards. Players with the same record share the position. Includes our tournaments and other organisers' events.</div>`
    + sheetFoot(i+1, parts.length));
  return renderSheets(pages, 900, 'most_decorated');
}

function setHofFilter(group, v){ hofFilter[group] = v; renderHallOfFame(true) }

function openHofModal(id){
  if(!isAdmin()){ toast('Admin access required', true); return }
  const h0 = id ? STORE.hof.find(x=>x.id===id) : {type:'champion', organizer:'ours', date:String(new Date().getFullYear())};
  if(!h0) return;
  const h = {...h0, type: h0.type==='award' ? 'champion' : h0.type};
  const [yy, mm] = String(h.date||'').split('-');
  const thisYear = new Date().getFullYear();
  const years = []; for(let y=thisYear+1; y>=2015; y--) years.push(y);
  openModal(`
    <div class="modal-head"><div class="modal-title">${id?'Edit':'Add'} achievement</div><button type="button" class="btn btn-ghost btn-icon" onclick="closeModal()" aria-label="Close">${ICON_X}</button></div>
    <div class="modal-body">
      <div class="form-group">
        <label class="form-label" for="h_player">Player</label>
        <select class="form-select" id="h_player" onchange="document.getElementById('h_name_wrap').classList.toggle('hidden', this.value!=='__other')">
          ${STORE.players.map(p=>`<option value="${p.id}" ${h.playerId===p.id?'selected':''}>${esc(p.name)}</option>`).join('')}
          <option value="__other" ${id && !h.playerId ? 'selected' : ''}>Someone not in the player list…</option>
        </select>
      </div>
      <div class="form-group ${id && !h.playerId ? '' : 'hidden'}" id="h_name_wrap">
        <label class="form-label" for="h_name">Player name</label>
        <input class="form-input" id="h_name" maxlength="40" value="${esc(h.playerName||'')}" placeholder="e.g. FORMER PLAYER">
      </div>
      <div class="form-group">
        <span class="form-label">Achievement</span>
        <div class="hof-type-pick" role="radiogroup">
          ${Object.entries(HOF_TYPES).filter(([k])=>k!=='award').map(([k,t])=>`<label class="hof-type ${t.cls}"><input type="radio" name="h_type" value="${k}" ${h.type===k?'checked':''} onchange="hofTypeChanged()">${medalHTML(t.cls, t.medal, 34)}<span>${t.label}</span></label>`).join('')}
        </div>
      </div>
      <div class="form-group">
        <label class="form-label" for="h_tournament">Tournament</label>
        <input class="form-input" id="h_tournament" maxlength="80" value="${esc(h.tournament||'')}" placeholder="e.g. Milandhoo Champions League Season 4" autocomplete="off" oninput="hofSug('t')" onfocus="hofSug('t')">
        <div class="hsug" id="h_tsug" role="listbox" aria-label="Previous tournaments"></div>
      </div>
      <div class="form-group">
        <span class="form-label">Organised by</span>
        <div class="flex gap-8" style="flex-wrap:wrap">
          <label class="radio-pill"><input type="radio" name="h_org" value="ours" ${h.organizer!=='other'?'checked':''} onchange="document.getElementById('h_orgname_wrap').classList.add('hidden')">${HOF_OUR_ORG}</label>
          <label class="radio-pill"><input type="radio" name="h_org" value="other" ${h.organizer==='other'?'checked':''} onchange="document.getElementById('h_orgname_wrap').classList.remove('hidden')">Another organiser</label>
        </div>
      </div>
      <div class="form-group ${h.organizer==='other'?'':'hidden'}" id="h_orgname_wrap">
        <label class="form-label" for="h_orgname">Organiser name</label>
        <input class="form-input" id="h_orgname" maxlength="60" value="${esc(h.organizerName||'')}" placeholder="e.g. Maldives eSports Association" autocomplete="off" oninput="hofSug('o')" onfocus="hofSug('o')">
        <div class="hsug" id="h_osug" role="listbox" aria-label="Previous organisers"></div>
      </div>
      <div class="form-row">
        <div class="form-group"><label class="form-label" for="h_month">Month (optional)</label>
          <select class="form-select" id="h_month"><option value="">—</option>${MONTHS.map((m,i)=>`<option value="${String(i+1).padStart(2,'0')}" ${mm===String(i+1).padStart(2,'0')?'selected':''}>${m}</option>`).join('')}</select>
        </div>
        <div class="form-group"><label class="form-label" for="h_year">Year</label>
          <select class="form-select" id="h_year">${years.map(y=>`<option value="${y}" ${String(y)===(yy||String(thisYear))?'selected':''}>${y}</option>`).join('')}<option value="" ${id && !yy?'selected':''}>Not sure</option></select>
        </div>
      </div>
      <div class="form-group">
        <label class="form-label" for="h_note">Note (optional)</label>
        <textarea class="form-textarea" id="h_note" maxlength="300" placeholder="e.g. Beat AXE77 3–1 in the final">${esc(h.note||'')}</textarea>
      </div>
    </div>
    <div class="modal-foot">
      ${id ? `<button type="button" class="btn btn-ghost" style="margin-right:auto;color:var(--danger-ink)" onclick="deleteHof('${id}')">Delete</button>` : ''}
      <button type="button" class="btn btn-secondary" onclick="closeModal()">Cancel</button>
      <button type="button" class="btn btn-primary" onclick="saveHof('${id||''}')">${id?'Save changes':'Add to Hall of Fame'}</button>
    </div>`);
  if(!STORE.players.length){ document.getElementById('h_player').value='__other'; document.getElementById('h_name_wrap').classList.remove('hidden') }
  hofSug('t'); hofSug('o');
}
function hofTypeChanged(){}
/* Tournaments and organisers already in the Hall of Fame (and this app's own tournaments), newest first. */
function hofKnown(){
  const tours = new Map(), orgs = new Map();
  const key = x => String(x||'').trim().toLowerCase();
  [...STORE.hof].sort((a,b)=>String(b.date||'').localeCompare(String(a.date||''))).forEach(h=>{
    const nm = String(h.tournament||'').trim();
    if(nm && !tours.has(key(nm))) tours.set(key(nm), {name:nm, org: h.organizer==='other' ? 'other' : 'ours', orgName: h.organizerName||'', date: h.date||'', n:0});
    if(nm) tours.get(key(nm)).n++;
    const on = String(h.organizerName||'').trim();
    if(h.organizer==='other' && on){ if(!orgs.has(key(on))) orgs.set(key(on), {name:on, n:0}); orgs.get(key(on)).n++ }
  });
  STORE.tournaments.filter(t=>t.status==='completed' && !isFriendly(t)).forEach(t=>{
    if(!tours.has(key(t.name))) tours.set(key(t.name), {name:t.name, org:'ours', orgName:'', date: String(t.completedAt||t.date||'').slice(0,7), n:0});
  });
  return {tours:[...tours.values()], orgs:[...orgs.values()].sort((a,b)=>b.n-a.n || a.name.localeCompare(b.name))};
}
function hofSug(kind){
  const box = document.getElementById(kind==='t' ? 'h_tsug' : 'h_osug'), inp = document.getElementById(kind==='t' ? 'h_tournament' : 'h_orgname');
  if(!box || !inp) return;
  const q = inp.value.trim().toLowerCase(), k = hofKnown();
  if(!q){ box.innerHTML = ''; box._list = []; return }   // suggestions only once something is typed
  const list = (kind==='t' ? k.tours : k.orgs).filter(x=>x.name.toLowerCase().includes(q)).filter(x=>x.name.toLowerCase()!==q).slice(0, 6);
  if(!list.length){ box.innerHTML = ''; return }
  const when = d => { const [y,m] = String(d||'').split('-'); return y ? `${m ? MONTHS[+m-1].slice(0,3)+' ' : ''}${y}` : '' };
  box.innerHTML = `<span class="hsug-h">${kind==='t' ? 'Did you mean' : 'Organisers used before'}</span>` + list.map((x,i)=> kind==='t'
    ? `<button type="button" class="hsug-i" role="option" onclick="hofPick('t',${i})"><b>${esc(x.name)}</b><small>${x.org==='other' ? esc(x.orgName||'Another organiser') : esc(HOF_OUR_ORG)}${x.date ? ' · '+esc(when(x.date)) : ''}</small></button>`
    : `<button type="button" class="hsug-i" role="option" onclick="hofPick('o',${i})"><b>${esc(x.name)}</b><small>${x.n} achievement${x.n===1?'':'s'}</small></button>`).join('');
  box._list = list;
}
function hofPick(kind, i){
  const box = document.getElementById(kind==='t' ? 'h_tsug' : 'h_osug'), x = box?._list?.[i]; if(!x) return;
  if(kind==='o'){ document.getElementById('h_orgname').value = x.name; hofSug('o'); return }
  document.getElementById('h_tournament').value = x.name;
  // The same tournament has the same organiser and date, so those fill in too.
  const other = x.org==='other';
  const r = document.querySelector(`input[name="h_org"][value="${other ? 'other' : 'ours'}"]`); if(r) r.checked = true;
  document.getElementById('h_orgname_wrap').classList.toggle('hidden', !other);
  if(other) document.getElementById('h_orgname').value = x.orgName || '';
  const [y, m] = String(x.date||'').split('-');
  if(y && document.querySelector(`#h_year option[value="${y}"]`)) document.getElementById('h_year').value = y;
  if(m) document.getElementById('h_month').value = m;
  hofSug('t'); hofSug('o');
  toast('Tournament, organiser and date filled in');
}
function saveHof(id){
  const sel = document.getElementById('h_player').value;
  const other = sel==='__other';
  const playerName = other ? cleanText(document.getElementById('h_name').value) : '';
  if(other && !playerName){ toast('Enter the player name', true); return }
  const type = document.querySelector('input[name="h_type"]:checked')?.value || 'champion';
  const title = '';
  const tournament = cleanText(document.getElementById('h_tournament').value);
  if(!tournament){ toast('Enter the tournament name', true); return }
  const organizer = document.querySelector('input[name="h_org"]:checked')?.value==='other' ? 'other' : 'ours';
  const organizerName = organizer==='other' ? cleanText(document.getElementById('h_orgname').value) : '';
  if(organizer==='other' && !organizerName){ toast('Enter the organiser name', true); return }
  const y = document.getElementById('h_year').value, m = document.getElementById('h_month').value;
  const date = y ? (m ? `${y}-${m}` : y) : '';
  const note = document.getElementById('h_note').value.trim();
  const list = DB.get('hof');
  const entry = {playerId: other ? null : sel, playerName: other ? playerName : (STORE.players.find(p=>p.id===sel)?.name || ''), type, title, tournament, organizer, organizerName, date, note};
  if(id){ const i = list.findIndex(x=>x.id===id); if(i>=0) list[i] = {...list[i], ...entry, updatedAt:new Date().toISOString()} }
  else list.push({id:uid(), ...entry, createdAt:new Date().toISOString()});
  DB.set('hof', list.sort(hofSort));
  closeModal(); rerender(); toast(id ? 'Achievement updated' : 'Added to the Hall of Fame');
}
async function deleteHof(id){
  const h = STORE.hof.find(x=>x.id===id); if(!h) return;
  const ok = await confirmDialog('Delete achievement', `Remove "${hofTitle(h)} · ${h.tournament}" for ${hofPlayer(h).name} from the Hall of Fame?`, 'Delete');
  if(!ok) return;
  DB.set('hof', DB.get('hof').filter(x=>x.id!==id));
  rerender(); toast('Achievement removed');
}
async function importHofFromTournaments(){
  const list = DB.get('hof');
  const have = new Set(list.filter(h=>h.sourceId).map(h=>h.sourceId+':'+h.type));
  const add = [];
  STORE.tournaments.filter(t=>t.status==='completed' && !isFriendly(t)).forEach(t=>{
    [['champion',t.champion],['runner_up',t.runnerUp],['third',t.thirdPlace]].forEach(([type,pid])=>{
      if(!pid || have.has(t.id+':'+type)) return;
      const d = t.completedAt || t.startDateTime || t.date || '';
      add.push({id:uid(), playerId:pid, playerName:playerName(pid), type, title:'', tournament:t.name, organizer:'ours', organizerName:'', date: d ? String(d).slice(0,7) : '', when: t.completedAt || '', note:'', sourceId:t.id, createdAt:new Date().toISOString()});
    });
  });
  if(!add.length){ toast('Every finished tournament is already in the Hall of Fame'); return }
  const ok = await confirmDialog('Import from our tournaments', `Add ${add.length} placing${add.length>1?'s':''} (champions, runners-up and third places) from tournaments finished in this app? You can edit or delete them afterwards.`, 'Import');
  if(!ok) return;
  DB.set('hof', list.concat(add).sort(hofSort));
  rerender(); toast(`Added ${add.length} achievement${add.length>1?'s':''}`);
}
const HOF_PER_PAGE = 12;
const hofYearOf = h => String(h.date||'').slice(0,4) || '';
function exportHofSheet(){
  if(!isAdmin()){ toast('Only organisers can export', true); return }
  // Export choices: every year together, or one year at a time.
  // The list as the page shows it, MG and National together, or the League champions poster.
  EXPORT_CTX.scopes = [{id:'view', label:HOF_SIDES[hofFilter.org] || 'This list'}, {id:'both', label:'MG + National'}, {id:'league', label:'League champions'}];
  const list = hofFiltered();
  const parts = chunk(list, HOF_PER_PAGE);
  const pages = parts.map((part, i)=>{
    const body = `<div class="xs-card" style="padding:6px 18px"><div class="hof-list xs-list">${part.map(h=>hofItem(h,false)).join('')}</div></div>`;
    return sheetHeader(null, 'Hall of Fame', `${list.length} achievement${list.length===1?'':'s'}${parts.length>1?` · Page ${i+1} of ${parts.length}`:''} · ${fmtDate(new Date())}`) + body + sheetFoot(i+1, parts.length);
  });
  return renderSheets(pages, 900, 'hall_of_fame');
}

/* =========================
   LEADERBOARD
   ========================= */
function renderLeaderboard(){
  const stats = calculateAllStats();
  const enriched = rankPlayers(stats);
  const totalMatches = Math.round(enriched.reduce((s,x)=>s+x.s.matches,0)/2);
  const totalGoals = enriched.reduce((s,x)=>s+x.s.gf,0);
  const podium = [1,2,3].map(r=>enriched.filter(x=>x.rank===r && x.s.pts>0)).filter(g=>g.length);
  const newest = latestBatchCutoff()?.newest;
  setHeader('Community', 'Leaderboard');
  const again = !!document.querySelector('#main .lb3');   // a live refresh of the same page: no entrance
  document.getElementById('main').innerHTML = `
    ${statStrip([['users','Players', STORE.players.length], ['circle-dot','Matches', totalMatches], ['goal','Goals', totalGoals], ['trophy','Finished', STORE.tournaments.filter(t=>t.status==='completed').length]])}
    ${podium.length ? `<section class="lb3 ${again?'':'enter'}" aria-label="Top three">${podium.map(lbPodCard).join('')}</section>` : ''}
    <section id="leaderboardExport" class="card lb-card" aria-label="Community leaderboard">
      <div class="lb-card-head">
        <div><h2 class="card-title lb-title">Standings<span class="lb-live"><i aria-hidden="true"></i>Live</span></h2><div class="lb-sub">${newest ? `Updated ${whenText(newest)}` : 'Updates with every result'}</div><div class="lb-pts">Win <b>3</b> · Draw <b>1</b> · Loss <b>0</b> · Title <b class="g">+10</b> <span>· MG tournaments only</span></div></div>
        <button type="button" class="export-btn" onclick="exportAsJPEG('leaderboardExport','milandhoo_leaderboard')">${ICON_DL}<span>Export</span></button>
      </div>
      <div class="lbx-wrap">${lbTable(enriched, 0)}</div>
    </section>`;
  if(!again) lbPodEnter();
}
/* A slim row of community numbers: icon, value, label. */
function statStrip(items){
  return `<div class="stat-strip">${items.map(([i,l,v],k)=>`<div class="ss-item${(l==='Live' || l==='Live now') && v>0 ? ' is-live' : ''}" style="--k:${k}"><span class="ss-ic">${ic(i,18)}</span><b>${v}</b><span>${l}</span></div>`).join('')}</div>`;
}
const ORDINAL = {1:'1st', 2:'2nd', 3:'3rd'};
/* One place on the podium strip (2nd · 1st · 3rd side by side). Shared places show everyone on those points. */
function lbPodCard(group){
  const r = group[0].rank, m = MEDAL_BY_RANK[r], lead = group[0], n = group.length;
  const av = n===1 ? renderAvatar(lead.p, r===1 ? 72 : 56)
    : `<span class="lb3-stack">${group.slice(0,3).map(x=>renderAvatar(x.p, r===1 ? 48 : 40)).join('')}</span>`;
  const name = n===1 ? esc(lead.p.name) : group.map(x=>esc(x.p.name)).join(', ');
  return `<button type="button" class="lb3-slot p${r} ${m}" onclick="${n===1 ? `openPlayer('${lead.p.id}')` : `openPlayer('${lead.p.id}')`}" aria-label="${ORDINAL[r]}: ${n===1 ? esc(lead.p.name) : n+' players'}, ${lead.s.pts} points">
    ${av}
    <span class="lb3-name">${name}</span>
    ${n>1 ? `<span class="lb3-shared">Shared ${ORDINAL[r]}</span>` : `<span class="lb3-rec">${lead.s.wins}W ${lead.s.draws}D ${lead.s.losses}L</span>`}
    <span class="lb3-pts"><b data-to="${lead.s.pts}">${lead.s.pts}</b>pts</span>
    <span class="lb3-step" aria-hidden="true"><b>${r}</b></span>
  </button>`;
}
function lbLegend(){ return '' }
/* Podium entrance: the steps rise (3rd, 2nd, then 1st), players drop in and the points count up. */
let LB_POD = 0;
function lbPodEnter(){
  const box = document.querySelector('#main .lb3.enter'); if(!box) return;
  const tok = ++LB_POD;
  if(matchMedia('(prefers-reduced-motion: reduce)').matches){ box.classList.remove('enter'); return }
  const delay = {p3:300, p2:520, p1:760};
  box.querySelectorAll('.lb3-slot').forEach(slot=>{
    const b = slot.querySelector('.lb3-pts b'), to = +b.dataset.to || 0, d = delay[[...slot.classList].find(c=>/^p\d$/.test(c))] || 300;
    b.textContent = '0';
    setTimeout(()=>{ const t0 = performance.now(), dur = 900;
      const step = now => { if(tok!==LB_POD){ b.textContent = to; return } const k = Math.min(1, (now - t0)/dur), e = 1 - Math.pow(1-k, 3); b.textContent = Math.round(to*e); if(k<1 && b.isConnected) requestAnimationFrame(step) };
      requestAnimationFrame(step) }, d + 250);
  });
  setTimeout(()=>{ if(tok===LB_POD) box.classList.remove('enter') }, 2600);
}
/* After the splash, and on every page change: start the page's own animations from the beginning,
   so they are seen (they would otherwise have played behind the splash). */
function pageExtras(){
  const m = document.getElementById('main'); if(!m) return;
  if(reduceMotion()){ pageReveal(m); return }
  try{ m.getAnimations({subtree:true}).forEach(a=>{ const t = a.effect?.target; if(t && t.parentElement!==m && (typeof CSSAnimation==='undefined' || a instanceof CSSAnimation)){ a.currentTime = 0; if(a.playState!=='running') a.play() } }) }catch{}
  const lb = m.querySelector('.lb3'); if(lb){ lb.classList.remove('enter'); void lb.offsetWidth; lb.classList.add('enter'); lbPodEnter() }
  m.querySelectorAll('.ss-item b').forEach(el=>{
    const end = +el.textContent.trim(); if(!Number.isFinite(end) || end < 2 || el.dataset.cu) return;
    el.dataset.cu = '1'; const t0 = performance.now(), dur = Math.min(1200, 500 + end*4);
    const step = now => { if(!el.isConnected) return; const k = Math.min(1,(now-t0)/dur), e = 1 - Math.pow(1-k,3); el.textContent = Math.round(end*e); if(k<1) requestAnimationFrame(step); else { el.textContent = end; delete el.dataset.cu } };
    el.textContent = '0'; requestAnimationFrame(step);
  });
  botChatStart();
  pageReveal(m);
}

/* The leaderboard table: used on the page and, 10 players per page, in the export. */
function lbTable(rows, offset){
  return `
        <table class="lbx lb-table">
          <thead><tr><th scope="col">#</th><th scope="col" class="l">Player</th><th scope="col">P</th><th scope="col">W</th><th scope="col">D</th><th scope="col">L</th><th scope="col">GF</th><th scope="col">GA</th><th scope="col">GD</th><th scope="col">Win %</th><th scope="col" class="th-tr" title="MG titles won"><span class="th-full">Trophies</span><span class="th-ic" aria-label="Titles">${ic('trophy',14)}</span></th><th scope="col" class="pts">PTS</th></tr></thead>
          <tbody>
            ${rows.length===0 ? `<tr><td colspan="12" class="t-center text-muted" style="padding:40px">No players yet</td></tr>` :
              rows.map((x,j)=>{ const i = offset + j; const gd = x.s.gf-x.s.ga; const top = x.rank<=3 && x.s.pts>0; return `
                <tr class="${top?'top':''}" title="${x.s.ptsMatch} match pts + ${x.s.ptsPlace} champion bonus" ${EXPORT_CTX.fb||!currentView ? '' : `onclick="openPlayer('${x.p.id}')" style="cursor:pointer"`}>
                  <td><span class="rk-wrap">${rankMark(x)}</span></td>
                  <td class="l"><span class="who">${renderAvatar(x.p, 34)}<span class="who-n">${esc(x.p.name)}</span>${x.s.tourneyWins ? `<span class="who-t" title="${x.s.tourneyWins} MG title${x.s.tourneyWins>1?'s':''} won" aria-label="${x.s.tourneyWins} MG title${x.s.tourneyWins>1?'s':''}">${ic('trophy',12)}${x.s.tourneyWins}</span>` : ''}</span></td>
                  <td>${x.s.matches}</td><td>${x.s.wins}</td><td>${x.s.draws}</td><td>${x.s.losses}</td>
                  <td>${x.s.gf}</td><td>${x.s.ga}</td>
                  <td class="muted">${gd>0?'+':''}${gd}</td>
                  <td class="pct">${x.s.winPct}%</td>
                  <td>${x.s.tourneyWins>0 ? `<span class="lbx-title">${x.s.tourneyWins}</span>` : '<span class="dec-0">0</span>'}</td>
                  <td class="pts"><span class="lbx-pts">${x.s.pts}</span></td>
                </tr>`}).join('')}
          </tbody>
        </table>`;
}
const LB_PER_PAGE = 12;
function exportLeaderboardSheet(){
  if(!isAdmin()){ toast('Only organisers can export', true); return }
  EXPORT_CTX.scopes = [{id:'all', label:'All players'}, {id:'top10', label:'Top 10'}];
  const enriched = rankPlayers(calculateAllStats());
  const parts = chunk(enriched, LB_PER_PAGE);
  const pages = parts.map((part, i)=> sheetHeader(null, 'Community Leaderboard', `All-time ranking by total points · ${fmtDate(new Date())}${parts.length>1?` · Page ${i+1} of ${parts.length}`:''}`)
    + `<div class="xs-card" style="padding:8px 14px">${lbTable(part, i*LB_PER_PAGE)}</div>`
    + `<div class="xs-points"><b>${esc(PTS_LEGEND)}</b><br>${esc(PTS_RANKING)}</div>`
    + sheetFoot(i+1, parts.length));
  return renderSheets(pages, 900, 'milandhoo_leaderboard');
}

/* =========================
   TELEGRAM: players' own fixtures by private message
   The bot (@MGefootballbot) and its sending run on the server (supabase/functions/telegram).
   Draws send automatically; organisers can also resend from "Message players".
   ========================= */
const TG_BOT_LINK = 'https://t.me/MGefootballbot?start=link';
const TG_SVG = '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M21.5 4.1 2.9 11.3c-1.3.5-1.2 2.3.1 2.6l4.6 1.4 1.8 5.6c.3 1 1.6 1.3 2.3.5l2.6-2.6 4.6 3.4c.9.6 2.1.1 2.3-.9l3.1-15.1c.3-1.4-1.1-2.6-2.8-2.1zM17 8.3l-7.6 6.9-.3 3.2-1.4-4.4L17 8.3z"/></svg>';
const WA_SVG = '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.6.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.3 2.2 2.2 0 0 0 .2-1.3c-.1-.1-.3-.2-.5-.3z"/></svg>';
const SMS_SVG = ic('message-circle',16);
let TG_MSG = {tid:null, players:[]};

async function tgCall(body){
  if(!AUTH.sb) throw new Error('Still connecting. Try again in a moment.');
  const {data, error} = await AUTH.sb.functions.invoke('telegram', {body});
  if(error) throw new Error(error.message || 'The server did not answer');
  if(data?.error) throw new Error(data.error);
  return data;
}
async function tgLinks(){
  if(!AUTH.sb) return null;
  const {data, error} = await AUTH.sb.from('telegram_links').select('player_id,tg_name,linked_at');
  return error ? null : new Map((data||[]).map(r=>[r.player_id, r]));
}
async function renderTgStatus(){
  const el = document.getElementById('tgStatus'); if(!el) return;
  const links = await tgLinks();
  if(!links){ el.innerHTML = '<span class="text-sm text-muted">Could not check linked players right now.</span>'; return }
  const not = STORE.players.filter(p=>!links.has(p.id)).sort((a,b)=>a.name.localeCompare(b.name));
  const n = STORE.players.length - not.length;
  el.innerHTML = `<div class="tg-meter"><div><b>${n}</b> of ${STORE.players.length} players linked</div><span class="tg-bar"><i style="width:${STORE.players.length ? Math.round(n/STORE.players.length*100) : 0}%"></i></span></div>
    ${not.length ? `<details class="tg-missing" open><summary><span>Not linked yet</span><span class="ar-n">${not.length}</span>${ic('chevron-down',18)}</summary><ul class="tg-grid">${not.map(p=>`<li><button type="button" onclick="openPlayer('${p.id}')">${renderAvatar(p,32)}<span><b>${esc(p.name)}</b><small class="${STORE.phones[p.id]?'':'warn'}">${STORE.phones[p.id]?'Number saved':'No number'}</small></span></button></li>`).join('')}</ul></details>` : '<span class="text-sm" style="color:var(--success-ink);font-weight:600">Everyone is linked.</span>'}`;
}

function waLink(phone, text){ const n = telegramNumber(phone); return n ? `https://wa.me/${n}?text=${encodeURIComponent(text)}` : '' }
function smsLink(phone, text){ const n = telegramNumber(phone); return n ? `sms:+${n}${/iPhone|iPad|iPod|Macintosh/.test(navigator.userAgent)?'&':'?'}body=${encodeURIComponent(text)}` : '' }

async function openMessagePlayersModal(tid){
  if(!isAdmin()){ toast('Admin access required', true); return }
  const t = STORE.tournaments.find(x=>x.id===tid); if(!t) return;
  openModal(`<div class="modal-head"><div class="modal-title">Message players</div><button type="button" class="btn btn-ghost btn-icon" onclick="closeModal()" aria-label="Close">${ICON_X}</button></div>
    <div class="modal-body"><div class="text-sm text-muted">Getting each player's fixtures…</div></div>`, 'lg');
  try{
    const data = await tgCall({action:'texts', tid});
    TG_MSG = {tid, players: data.players || []};
    renderMessagePlayers();
  }catch(e){
    const body = document.querySelector('#modal .modal-body'); if(body) body.innerHTML = `<div class="config-helper">Couldn't load the messages: ${esc(e.message)}</div>`;
  }
}
function renderMessagePlayers(){
  const t = STORE.tournaments.find(x=>x.id===TG_MSG.tid); if(!t) return;
  const rows = TG_MSG.players.map((x,i)=>({...x, i, p: STORE.players.find(p=>p.id===x.pid) || {name: playerName(x.pid)}})).sort((a,b)=> (a.linked===b.linked ? a.p.name.localeCompare(b.p.name) : a.linked ? 1 : -1));
  const linked = rows.filter(r=>r.linked && r.text).length;
  const body = document.querySelector('#modal .modal-body'); if(!body) return;
  body.innerHTML = `
    <div class="tg-hero">
      <div><p style="margin:0"><b>${linked} of ${rows.length}</b> players get their fixtures on Telegram automatically.</p><span>Everyone else: tap WhatsApp or SMS next to their name. Each message only has that player's own fixtures.</span></div>
      <button type="button" class="btn btn-primary" ${linked?'':'disabled'} onclick="sendTelegramFixtures('${t.id}')">${TG_SVG} Send to ${linked} on Telegram</button>
    </div>
    ${groupDeadlineAhead(t) ? `<div class="tg-hero tg-dl">
      <div><p style="margin:0"><b>Group deadline reminder</b></p><span>Sends each linked player who still has group matches to play their remaining fixtures, the deadline (${esc(fmtDateTime(t.groupDeadline))}) and the rules. It's also sent automatically at 18:00 on deadline day.</span></div>
      <button type="button" class="btn btn-primary" onclick="sendDeadlineReminder('${t.id}')">${ICON.alarm} Send reminder now</button>
    </div>` : ''}
    <div class="link-box"><input class="form-input" readonly value="${TG_BOT_LINK}" aria-label="Bot link" onclick="this.select()"><button type="button" class="btn btn-secondary" onclick="copyText('${TG_BOT_LINK}')">Copy bot link</button></div>
    <div class="msg-list">${rows.map(r=>{ const ph = STORE.phones[r.pid]; return `
      <div class="msg-row">
        ${renderAvatar(r.p, 34)}
        <div class="msg-main"><b>${esc(r.p.name)}</b>${r.text ? `<details><summary>Preview message</summary><pre>${esc(r.text)}</pre></details>` : '<span class="text-xs text-muted">No fixtures to send</span>'}</div>
        <div class="msg-acts">
          ${r.linked ? `<span class="tg-chip on">${TG_SVG} Telegram</span>` : ''}
          ${!r.linked && r.text && ph ? `<a class="btn btn-sm btn-wa" href="${esc(waLink(ph, r.text))}" target="_blank" rel="noopener">${WA_SVG} WhatsApp</a><a class="btn btn-sm btn-secondary" href="${esc(smsLink(ph, r.text))}">${SMS_SVG} SMS</a>` : ''}
          ${!r.linked && r.text && !ph ? `<span class="tg-chip">No number</span>` : ''}
          ${r.text ? `<button type="button" class="btn btn-sm btn-ghost" onclick="copyMessage(${r.i})" aria-label="Copy ${esc(r.p.name)}'s message">Copy</button>` : ''}
        </div>
      </div>`}).join('')}</div>`;
}
async function copyMessage(i){
  const x = TG_MSG.players[i]; if(!x?.text) return;
  try{ await navigator.clipboard.writeText(x.text); toast('Message copied') }catch{ toast('Copy is blocked here', true) }
}
function groupDeadlineAhead(t){
  return !!(t && t.status==='active' && t.format!=='single_elimination' && t.groupDeadline && !t.deadlineProcessed && deadlineMsOf(t.groupDeadline) > Date.now()
    && (t.fixtures||[]).some(f=>!(hasScore(f.score1) && hasScore(f.score2))));
}
async function sendDeadlineReminder(tid){
  const ok = await confirmDialog('Send deadline reminder', 'Send every linked player who still has group matches to play a Telegram reminder with their remaining fixtures, the deadline and the rules?', 'Send');
  if(!ok){ openMessagePlayersModal(tid); return }
  toast('Sending…');
  try{
    const r = await tgCall({action:'deadline', tid});
    toast(r.sent ? `Reminder sent to ${r.sent} player${r.sent===1?'':'s'} on Telegram${r.failed?` · ${r.failed} failed`:''}` : 'No linked players have group matches left to play', !!r.failed);
  }catch(e){ toast('Sending failed: ' + e.message, true) }
}
async function sendTelegramFixtures(tid){
  const linked = TG_MSG.players.filter(x=>x.linked && x.text).length;
  const ok = await confirmDialog('Send fixtures on Telegram', `Send ${linked} linked player${linked>1?'s':''} their own fixtures for this tournament now?`, 'Send');
  if(!ok){ openMessagePlayersModal(tid); return }
  toast('Sending…');
  try{
    const r = await tgCall({action:'send', tid});
    toast(`Sent to ${r.sent} player${r.sent===1?'':'s'} on Telegram${r.failed?` · ${r.failed} failed (they may have blocked the bot)`:''}`, !!r.failed);
  }catch(e){ toast('Sending failed: ' + e.message, true) }
}

/* =========================
   HEAD TO HEAD
   Every result between two players from live and completed tournaments:
   group/league fixtures, each knockout leg or game, and tie-breaker matches.
   ========================= */
let H2H = {a:null, b:null};
function h2hData(a, b){
  const ts = STORE.tournaments.filter(t=>(t.status==='active' || t.status==='completed') && !isFriendly(t))
    .sort((x,y)=> String(y.completedAt||y.startedAt||y.createdAt||'').localeCompare(String(x.completedAt||x.startedAt||x.createdAt||'')));
  const matches = [], ties = [];
  ts.forEach(t=>{
    tournamentMatches(t).forEach(m=>{
      if(!((m.a===a && m.b===b) || (m.a===b && m.b===a))) return;
      const ga = m.a===a ? m.ga : m.gb, gb = m.a===a ? m.gb : m.ga;
      matches.push({t, stage:m.stage, ga, gb, home: m.a===a});
    });
    (t.knockoutBracket||[]).flat().forEach(m=>{
      if(!m || m.isBye || !m.winner) return;
      if(!((m.team1===a && m.team2===b) || (m.team1===b && m.team2===a))) return;
      ties.push({t, round:m.round, winner:m.winner});
    });
  });
  const res = {aw:0, d:0, bw:0, agf:0, bgf:0, acs:0, bcs:0};
  matches.forEach(m=>{ res.agf+=m.ga; res.bgf+=m.gb; if(m.ga>m.gb) res.aw++; else if(m.gb>m.ga) res.bw++; else res.d++; if(m.gb===0) res.acs++; if(m.ga===0) res.bcs++ });
  res.awp = matches.length ? Math.round(res.aw/matches.length*100) : 0;
  res.bwp = matches.length ? Math.round(res.bw/matches.length*100) : 0;
  const best = side => { const list = matches.filter(m=> side==='a' ? m.ga>m.gb : m.gb>m.ga); if(!list.length) return null; return list.slice().sort((x,y)=> Math.abs(y.ga-y.gb)-Math.abs(x.ga-x.gb) || (y.ga+y.gb)-(x.ga+x.gb))[0] };
  const stats = calculateAllStats(), ranked = rankPlayers(stats);
  const rankOf = id => ranked.find(x=>x.p.id===id)?.rank || '–';
  const both = ts.filter(t=>(t.registrations||[]).some(r=>r.playerId===a) && (t.registrations||[]).some(r=>r.playerId===b)).length;
  return {a, b, na: playerName(a), nb: playerName(b), matches, ties, res, bestA:best('a'), bestB:best('b'), sa:stats[a], sb:stats[b], rankA:rankOf(a), rankB:rankOf(b), both,
    koA: ties.filter(x=>x.winner===a).length, koB: ties.filter(x=>x.winner===b).length};
}
/* Nothing is picked until the person chooses two players (players that no longer exist are cleared). */
function h2hDefaults(){
  const ids = STORE.players.map(p=>p.id);
  if(!ids.includes(H2H.a)) H2H.a = null;
  if(!ids.includes(H2H.b) || H2H.b===H2H.a) H2H.b = null;
}
function setH2H(side, id){ H2H[side] = id; if(H2H.a===H2H.b) H2H[side==='a'?'b':'a'] = null; renderH2H() }
/* Type-to-search player picker: type part of a name, then tap a match (or press Enter for the first). */
/* Player View: type to find a player in this tournament. */
function pvFilter(tid, q){
  const d = document.getElementById('pv_drop'), t = STORE.tournaments.find(x=>x.id===tid); if(!d || !t) return;
  const k = String(q||'').trim().toLowerCase();
  const all = (t.registrations||[]).map(r=>STORE.players.find(x=>x.id===r.playerId) || {id:r.playerId, name:playerName(r.playerId)});
  // Close spellings count too: the letters in order ("shem" finds "Shameem").
  const inOrder = (name, q) => { let i = 0; for(const ch of name){ if(ch===q[i]) i++; if(i===q.length) return true } return !q.length };
  let list = all.filter(p=>!k || p.name.toLowerCase().includes(k));
  if(k && !list.length) list = all.filter(p=>inOrder(p.name.toLowerCase().replace(/^mg\s+/,''), k.replace(/\s+/g,'')));
  list.sort((x,y)=> (k ? (x.name.toLowerCase().indexOf(k) - y.name.toLowerCase().indexOf(k)) : 0) || x.name.localeCompare(y.name));
  d.innerHTML = list.length ? list.map(p=>`<button type="button" class="sd-item" onmousedown="event.preventDefault()" onclick="selectPlayerView('${tid}','${p.id}')">${renderAvatar(p, 28)}<span class="sd-txt"><b>${esc(p.name)}</b></span></button>`).join('') : `<div class="sd-empty">No player in this tournament matches “${esc(q)}”</div>`;
  d.classList.add('show');
}
function pvClose(restore){
  document.getElementById('pv_drop')?.classList.remove('show');
  if(restore){ const inp = document.getElementById('pv_search'), id = document.getElementById('pv_select')?.value; if(inp && id && document.activeElement!==inp) inp.value = playerName(id) }
}
function pvKey(e){
  if(e.key==='Enter'){ e.preventDefault(); document.querySelector('#pv_drop.show .sd-item')?.click() }
  if(e.key==='Escape'){ pvClose(true); e.target.blur() }
}
function h2hPicker(side, label, p){
  return `<div class="h2h-sel ${side} ${p?'picked':''}"><span>${side==='a' ? 'Player 1' : 'Player 2'}</span>
    <div class="h2h-combo">
      ${p ? renderAvatar(p, 28) : `<span class="h2h-empty-av">${ic('user',16)}</span>`}
      <input class="form-input" id="h2h_${side}" value="${p ? esc(p.name) : ''}" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" name="h2h-pick-${side}-${Date.now()}" placeholder="${side==='a' ? 'Player 1' : 'Player 2'}: type a name…" aria-label="${side==='a' ? 'Player 1' : 'Player 2'}, type a player name"
        onfocus="this.select();h2hFilter('${side}', '')" oninput="h2hFilter('${side}', this.value)" onkeydown="h2hKey(event,'${side}')" onblur="setTimeout(()=>h2hClose('${side}', true), 150)">
      ${p ? `<button type="button" class="h2h-clear" onmousedown="event.preventDefault()" onclick="clearH2H('${side}')" aria-label="Clear ${side==='a'?'Player 1':'Player 2'}">${ic('x',16)}</button>` : ic('search',16,'h2h-chev')}
      <div class="h2h-drop" id="h2h_${side}_drop" role="listbox"></div>
    </div></div>`;
}
function h2hFilter(side, q){
  const d = document.getElementById(`h2h_${side}_drop`); if(!d) return;
  const other = side==='a' ? H2H.b : H2H.a;
  const k = String(q||'').trim().toLowerCase();
  const list = STORE.players.filter(p=>p.id!==other && (!k || p.name.toLowerCase().includes(k)))
    .sort((x,y)=> (k ? (x.name.toLowerCase().indexOf(k) - y.name.toLowerCase().indexOf(k)) : 0) || x.name.localeCompare(y.name));
  d.innerHTML = list.length ? list.map(p=>`<button type="button" class="sd-item" onmousedown="event.preventDefault()" onclick="setH2H('${side}','${p.id}')">${renderAvatar(p, 28)}<span class="sd-txt"><b>${esc(p.name)}</b></span></button>`).join('') : `<div class="sd-empty">No player matches “${esc(q)}”</div>`;
  d.classList.add('show');
}
function h2hClose(side, restore){
  document.getElementById(`h2h_${side}_drop`)?.classList.remove('show');
  if(restore){ const inp = document.getElementById(`h2h_${side}`), p = STORE.players.find(x=>x.id===H2H[side]); if(inp && p && document.activeElement!==inp) inp.value = p.name }
}
function h2hKey(e, side){
  if(e.key==='Enter'){ e.preventDefault(); document.querySelector(`#h2h_${side}_drop.show .sd-item`)?.click() }
  if(e.key==='Escape'){ h2hClose(side, true); e.target.blur() }
}
function clearH2H(side){ H2H[side] = null; renderH2H(); setTimeout(()=>document.getElementById('h2h_'+side)?.focus(), 30) }
function swapH2H(){ [H2H.a, H2H.b] = [H2H.b, H2H.a]; renderH2H() }
const H2H_SWAP = ic('arrow-left-right',18);
function h2hBar(label, va, vb, fmt=v=>v, lowerIsBetter=false){
  const x = +va || 0, y = +vb || 0, tot = x + y;
  const pa = tot ? Math.round(x/tot*100) : 50;
  const lead = x===y ? '' : ((x>y) !== lowerIsBetter ? 'a' : 'b');
  return `<div class="h2h-row"><b class="${lead==='a'?'lead':''}">${fmt(va)}</b><div class="h2h-mid"><span>${label}</span><div class="h2h-bar"><i class="a" style="width:${pa}%"></i><i class="b" style="width:${100-pa}%"></i></div></div><b class="r ${lead==='b'?'lead':''}">${fmt(vb)}</b></div>`;
}
function h2hVsBody(D){
  const r = D.res, n = D.matches.length;
  if(!n) return `<div class="st-empty">No results between these two players yet in live or completed tournaments.</div>`;
  return `<div class="h2h-chips"><span><b>${n}</b>Matches</span><span><b>${r.d}</b>Draws</span>${D.ties.length?`<span><b>${D.ties.length}</b>Knockout ties</span>`:''}</div>
    <div class="h2h-bars">
    ${h2hBar('Wins', r.aw, r.bw)}
    ${h2hBar('Win rate', r.awp, r.bwp, v=>v+'%')}
    ${h2hBar('Goals scored', r.agf, r.bgf)}
    ${h2hBar('Goals per match', r.agf/n, r.bgf/n, v=>(Math.round(v*10)/10).toFixed(1))}
    ${h2hBar('Clean sheets', r.acs, r.bcs)}
    ${D.ties.length ? h2hBar('Knockout ties won', D.koA, D.koB) : h2hBar('Draws', r.d, r.d)}
    </div>
    <div class="h2h-best">
      <div><span>${esc(D.na)} · biggest win</span><b>${D.bestA ? `${D.bestA.ga}–${D.bestA.gb}` : '–'}</b><small>${D.bestA ? esc(D.bestA.t.name) : 'No wins yet'}</small></div>
      <div class="r"><span>${esc(D.nb)} · biggest win</span><b>${D.bestB ? `${D.bestB.gb}–${D.bestB.ga}` : '–'}</b><small>${D.bestB ? esc(D.bestB.t.name) : 'No wins yet'}</small></div>
    </div>`;
}
/* Every achievement in the Hall of Fame for a player: MG tournaments and national (other organisers) alike. */
function achCounts(pid){
  const all = hofAll().filter(h=>hofHasPlayer(h, pid));
  const c = t => all.filter(h=>h.type===t).length;
  const national = all.filter(h=>h.type==='champion' && hofSideOf(h)==='other').length;
  return {titles:c('champion'), national, mg:c('champion') - national, runner:c('runner_up'), third:c('third'), total:all.length};
}
function h2hCareerBody(D){
  const A = achCounts(D.a), B = achCounts(D.b);
  const grp = (icon, title, rows) => `<div class="h2h-grp"><div class="h2h-grp-h">${ic(icon,15)}<span>${title}</span></div><div class="h2h-bars">${rows}</div></div>`;
  return `<div class="h2h-groups">
    ${grp('trophy', 'Titles', h2hBar('Total titles', A.titles, B.titles) + h2hBar('MG tournament titles', A.mg, B.mg) + h2hBar('National tournament titles', A.national, B.national))}
    ${grp('medal', 'Podium finishes', h2hBar('Runner-up', A.runner, B.runner) + h2hBar('Third place', A.third, B.third) + h2hBar('All achievements', A.total, B.total))}
    ${grp('chart-column', 'Ranking and matches', h2hRankRow(D.rankA, D.rankB) + h2hBar('Ranking points', D.sa.pts, D.sb.pts) + h2hBar('Matches played', D.sa.matches, D.sb.matches) + h2hBar('Matches won', D.sa.wins, D.sb.wins))}
  </div>`;
}
function h2hTitleChip(pid){ const c = achCounts(pid); return `<span class="h2h-tchip ${c.titles?'':'none'}">${ic('trophy',13)}${c.titles} title${c.titles===1?'':'s'}</span>` }
/* Leaderboard position: the better (lower) rank is highlighted. */
function h2hRankRow(a, b){
  const lead = a===b ? '' : (a<b ? 'a' : 'b');
  return `<div class="h2h-row"><b class="${lead==='a'?'lead':''}">#${a}</b><div class="h2h-mid"><span>Leaderboard rank</span><div class="h2h-rank"><i class="${lead==='a'?'on a':''}"></i><i class="${lead==='b'?'on b':''}"></i></div></div><b class="r ${lead==='b'?'lead':''}">#${b}</b></div>`;
}
function renderH2H(){
  setHeader('Community', 'Head to Head');
  h2hDefaults();
  const main = document.getElementById('main');
  if(STORE.players.length<2){ main.innerHTML = `<div class="card empty"><div class="empty-title">Add at least two players</div><div class="text-sm">Head to head compares two players.</div></div>`; return }
  const pa = STORE.players.find(p=>p.id===H2H.a), pb = STORE.players.find(p=>p.id===H2H.b);
  if(!pa || !pb){
    main.innerHTML = `
      <div class="h2h-top"><span class="page-sub">Pick two players to compare them across every live and completed tournament</span></div>
      <section class="card h2h-pick">
        ${h2hPicker('a', 'Player', pa)}
        <div class="h2h-vs"><span class="h2h-vs-b">VS</span><button type="button" class="h2h-swap" onclick="swapH2H()" aria-label="Swap players" title="Swap players" ${pa||pb?'':'disabled'}>${H2H_SWAP}</button></div>
        ${h2hPicker('b', 'Against', pb)}
      </section>
      <section class="card h2h-start">
        <span class="h2h-start-ic h2h-3d ${typeof SW3D!=='undefined' && SW3D.failed ? '' : SW3D?.state==='ready' ? 'has-3d' : 'wait3d'}">${ic('swords',28)}</span>
        <b>${pa || pb ? 'Now pick the second player' : 'Choose two players'}</b>
        <span>Type a name in each box above. You'll see their wins against each other, every match they played and a career comparison.</span>
      </section>`;
    setTimeout(()=>{ if(typeof mountSwords3D==='function') mountSwords3D() }, 0);
    return;
  }
  const opts = sel => STORE.players.slice().sort((x,y)=>x.name.localeCompare(y.name)).map(p=>`<option value="${p.id}" ${p.id===sel?'selected':''}>${esc(p.name)}</option>`).join('');
  const D = h2hData(H2H.a, H2H.b), r = D.res, n = D.matches.length;
  const pct = v => v + '%';
  const winPct = s => Math.round(parseFloat(s?.winPct||0));
  main.innerHTML = `
    <div class="h2h-top"><span class="page-sub">Compare two players across all live and completed tournaments</span><button type="button" class="export-btn" onclick="exportH2H()">${ICON_DL} Export</button></div>
    <section class="card h2h-pick">
      ${h2hPicker('a', 'Player', pa)}
      <div class="h2h-vs"><span class="h2h-vs-b">VS</span><button type="button" class="h2h-swap" onclick="swapH2H()" aria-label="Swap players" title="Swap players">${H2H_SWAP}</button></div>
      ${h2hPicker('b', 'Against', pb)}
    </section>

    <section class="h2h-hero">
      <div class="h2h-side a">${renderAvatar(pa, 84)}<b>${esc(pa.name)}</b><span>Rank #${D.rankA}</span>${h2hTitleChip(pa.id)}</div>
      <div class="h2h-score">
        <div class="h2h-big"><b>${r.aw}</b><i>–</i><b>${r.d}</b><i>–</i><b>${r.bw}</b></div>
        <div class="h2h-lbl"><span>Wins</span><span>Draws</span><span>Wins</span></div>
        <div class="h2h-sub">${n ? `${n} match${n>1?'es':''} against each other` : 'They have not played each other yet'}${D.ties.length ? ` · knockout ties ${D.koA}–${D.koB}` : ''}</div>
      </div>
      <div class="h2h-side b">${renderAvatar(pb, 84)}<b>${esc(pb.name)}</b><span>Rank #${D.rankB}</span>${h2hTitleChip(pb.id)}</div>
    </section>

    <section class="card h2h-card">
      <div class="h2h-card-h">${statIco('h2hvs','blue')}<b>Against each other</b></div>
      ${h2hVsBody(D)}
    </section>
    <section class="card h2h-card">
      <div class="h2h-card-h">${statIco('wins','gold')}<b>Career comparison</b></div>
      ${h2hCareerBody(D)}
    </section>

    <section class="card h2h-card">
      <div class="h2h-card-h">${statIco('matches','purple')}<b>Match results</b></div>
      ${n ? `<div class="h2h-list">${D.matches.map(m=>`<div class="h2h-m">
          <span class="h2h-m-a ${m.ga>m.gb?'w':''}">${esc(pa.name)}</span>
          <span class="result-pill">${m.ga} – ${m.gb}</span>
          <span class="h2h-m-b ${m.gb>m.ga?'w':''}">${esc(pb.name)}</span>
          <small>${esc(m.t.name)} · ${esc(m.stage)}</small>
        </div>`).join('')}</div>` : `<div class="st-empty">Matches between ${esc(pa.name)} and ${esc(pb.name)} will appear here.</div>`}
      <div class="text-xs text-muted">From live and completed tournaments. Played in ${D.both} tournament${D.both===1?'':'s'} together.</div>
    </section>`;
}
/* Head to head posters: 1) the two players and their matches against each other, 2) career comparison
   (titles first), 3+) every result between them. Each page names both players, blue on the left, gold on the right. */
function fhxRow(label, a, b, fmt=v=>v, lowerBetter=false){
  const x = +a || 0, y = +b || 0, tot = x + y;
  // Lower is better (rank): the better player gets the longer bar.
  const pa = !tot ? 50 : lowerBetter ? Math.round((x && y ? (1/x)/((1/x)+(1/y)) : (x ? 0 : 1))*100) : Math.round(x/tot*100);
  const lead = x===y ? '' : ((x>y) !== lowerBetter ? 'a' : 'b');
  return `<div class="fhx-row"><b class="v a ${lead==='a'?'lead':''}">${fmt(a)}</b><div class="mid"><span>${label}</span><i class="bar"><i class="ba" style="width:${pa}%"></i><i class="bb" style="width:${100-pa}%"></i></i></div><b class="v b ${lead==='b'?'lead':''}">${fmt(b)}</b></div>`;
}
function fhxSides(pa, pb){
  return `<div class="fhx-sides"><span class="sa">${renderAvatar(pa, 44)}<b>${esc(pa.name)}</b></span><span class="vs">vs</span><span class="sb"><b>${esc(pb.name)}</b>${renderAvatar(pb, 44)}</span></div>`;
}
function exportH2H(){
  if(!isAdmin()){ toast('Only organisers can export', true); return }
  const pa = STORE.players.find(p=>p.id===H2H.a), pb = STORE.players.find(p=>p.id===H2H.b);
  if(!pa || !pb) return;
  const D = h2hData(H2H.a, H2H.b), r = D.res, n = D.matches.length;
  const A = achCounts(D.a), B = achCounts(D.b);
  const title = `${pa.name} vs ${pb.name}`;
  const hero = `<div class="fhx-hero">
      <div class="s a">${renderAvatar(pa, 150)}<b>${esc(pa.name)}</b><span>Rank #${D.rankA}</span></div>
      <div class="m"><div class="big"><b>${r.aw}</b><i>–</i><b>${r.d}</b><i>–</i><b>${r.bw}</b></div><div class="lbl"><span>Wins</span><span>Draws</span><span>Wins</span></div>
        <div class="sub">${n ? `${n} match${n===1?'':'es'} played${D.ties.length?` · knockout ties ${D.koA}–${D.koB}`:''}` : 'Not played each other yet'}</div></div>
      <div class="s b">${renderAvatar(pb, 150)}<b>${esc(pb.name)}</b><span>Rank #${D.rankB}</span></div>
    </div>`;
  const vs = n ? `<div class="fhx-card"><div class="fhx-h">Against each other</div>
      ${fhxRow('Wins', r.aw, r.bw)}${fhxRow('Goals scored', r.agf, r.bgf)}${fhxRow('Goals per match', r.agf/n, r.bgf/n, v=>(Math.round(v*10)/10).toFixed(1))}
      ${fhxRow('Win rate', r.awp, r.bwp, v=>v+'%')}${fhxRow('Clean sheets', r.acs, r.bcs)}${D.ties.length ? fhxRow('Knockout ties won', D.koA, D.koB) : ''}
    </div>
    <div class="fhx-best"><div><span>${esc(pa.name)} · biggest win</span><b>${D.bestA ? `${D.bestA.ga}–${D.bestA.gb}` : '–'}</b><small>${D.bestA ? esc(D.bestA.t.name) : 'No wins yet'}</small></div>
      <div class="r"><span>${esc(pb.name)} · biggest win</span><b>${D.bestB ? `${D.bestB.gb}–${D.bestB.ga}` : '–'}</b><small>${D.bestB ? esc(D.bestB.t.name) : 'No wins yet'}</small></div></div>`
    : `<div class="fhx-card fhx-empty">They haven't played each other yet in a live or completed tournament.</div>`;
  const grp = (cls, h, rows) => `<div class="fhx-card ${cls}"><div class="fhx-h">${h}</div>${rows}</div>`;
  const career = fhxSides(pa, pb)
    + grp('gold', 'Titles', fhxRow('Total titles', A.titles, B.titles) + fhxRow('MG tournament titles', A.mg, B.mg) + fhxRow('National tournament titles', A.national, B.national))
    + grp('', 'Podium finishes', fhxRow('Runner-up', A.runner, B.runner) + fhxRow('Third place', A.third, B.third) + fhxRow('All achievements', A.total, B.total))
    + grp('', 'Ranking and matches', fhxRow('Leaderboard rank', D.rankA, D.rankB, v=>'#'+v, true) + fhxRow('Ranking points', D.sa.pts, D.sb.pts) + fhxRow('Matches played', D.sa.matches, D.sb.matches) + fhxRow('Matches won', D.sa.wins, D.sb.wins));
  const rows = D.matches.map(m=>`<div class="fhx-m"><div class="ln"><span class="a ${m.ga>m.gb?'w':''}">${esc(pa.name)}</span><span class="sc">${m.ga} – ${m.gb}</span><span class="b ${m.gb>m.ga?'w':''}">${esc(pb.name)}</span></div><small>${esc(m.t.name)} · ${esc(m.stage)}</small></div>`);
  const pages = [fbSheet(null, title, 'Head to head', hero + vs, 1, 1), fbSheet(null, title, 'Career comparison', career, 1, 1)];
  const more = n ? fbPack(rows, (set, i, k)=>fbSheet(null, title, `Match results${k>1?` · ${i+1}/${k}`:''}`, fhxSides(pa, pb) + `<div class="fhx-card fhx-list">${set.join('')}</div>`, i+1, k)) : [];
  EXPORT_CTX.zPerPage = true;
  return renderSheets(fbRenumber([...pages, ...more]), FB.w, `h2h_${slug(pa.name)}_vs_${slug(pb.name)}`);
}

/* =========================
   ADMIN
   ========================= */
/* Every tournament running now, each with its own Enter scores button. */
function adminRunningHTML(){
  const ts = STORE.tournaments.filter(t=>t.status==='active' || t.status==='open').sort((a,b)=>(a.status==='active'?0:1)-(b.status==='active'?0:1));
  if(!ts.length) return `<section class="card adm-run"><h2 class="card-title">Running now</h2><div class="ar-empty">${ic('trophy',22)}<span>No tournament is running. Create one below.</span></div></section>`;
  const row = t => {
    const fx = t.fixtures||[], kb = (t.knockoutBracket||[]).flat().filter(m=>m && !m.isBye);
    const done = fx.filter(fxDone).length + kb.filter(m=>m.winner).length, all = fx.length + kb.length;
    const pct = all ? Math.round(done/all*100) : 0;
    const stage = t.status==='open' ? 'Registration open' : t.knockoutDrawn && (!fx.length || fx.every(fxDone) || groupLocked(t)) ? 'Knockout' : t.format==='league' ? 'League' : t.format==='single_elimination' ? 'Knockout' : 'Group stage';
    const meta = t.status==='open' ? `${(t.registrations||[]).length} registered${t.regDeadline ? ` · closes ${esc(fmtShort(t.regDeadline))}` : ''}` : `${done} of ${all} played`;
    return `<li class="ar-row">
      <button type="button" class="ar-main" onclick="navigate('tournament-detail','${t.id}')">
        ${tournamentLogo(t, 44)}
        <span class="ar-txt"><b>${esc(t.name)}</b><small><span class="ar-st ${t.status}">${stage}</span>${meta}</small>
          ${t.status==='active' && all ? `<span class="ar-bar"><i style="width:${Math.max(2,pct)}%"></i></span>` : ''}</span>
      </button>
      ${scoreTabAvailable(t) ? `<button type="button" class="btn btn-primary btn-sm ar-go" onclick="navigate('tournament-detail','${t.id}',{tab:'tab-scores'})">${ic('square-pen',16)}<span>Enter scores</span></button>`
        : `<button type="button" class="btn btn-secondary btn-sm ar-go" onclick="navigate('tournament-detail','${t.id}')">${ic('arrow-right',16)}<span>Open</span></button>`}
    </li>`;
  };
  return `<section class="card adm-run"><h2 class="card-title">Running now <span class="ar-n">${ts.length}</span></h2><ul class="ar-list">${ts.map(row).join('')}</ul></section>`;
}
function renderAdmin(){
  setTimeout(()=>{ if(document.getElementById('tgStatus')) renderTgStatus() }, 0);
  const main = document.getElementById('main');
  setHeader('Community', 'Admin Panel');
  const mark = communityMark(64);
  if(STORE.resetMode && AUTH.user){ renderResetPassword(main, mark); return }
  if(!STORE.admin){ if(!AUTH.sb && !STORE.live){ renderSkeleton(); setHeader('Community', 'Admin Panel'); return } renderSignIn(main, mark); return }
  if(!STORE.live){ main.innerHTML = `<div class="card empty"><div class="empty-title">Loading organiser tools…</div><div class="text-sm">Getting the latest data first, so nothing is saved from an older copy.</div></div>`; return }
  const live = STORE.tournaments.filter(t=>t.status==='active').length;
  const tabs = [['overview','Overview','layout-grid'],['telegram','Telegram bot','send'],['branding','Branding','palette'],['organisers','Organisers','shield-check'],['year','Year in review','calendar-range'],['data','Backup','database']];
  if(!tabs.some(x=>x[0]===adminTab)) adminTab = 'overview';
  const qa = (icon, label, sub, act, primary) => `<button type="button" class="qa ${primary?'primary':''}" onclick="${act}">${ic(icon,22)}<span><b>${label}</b><small>${sub}</small></span></button>`;
  let body = '';
  if(adminTab==='overview') body = `
      ${statStrip([['users','Players', STORE.players.length], ['trophy','Tournaments', STORE.tournaments.length], ['circle-play','Live', live], ['circle-check','Finished', STORE.tournaments.filter(t=>t.status==='completed').length]])}
      ${adminRunningHTML()}
      <section class="card adm-create"><h2 class="card-title">Create</h2>
        <div class="ac-grid">
          ${[['trophy','Tournament','Groups, league or knockout',"openCreateTournament()"],['user-plus','Player','Photo, phone and squad',"openPlayerModal()"],['handshake','Friendly','Team vs team or knockout',"openFriendlyModal()"],['award','Achievement','Add a trophy to the Hall of Fame',"openHofModal()"]].map(([i,l,sub,act])=>`<button type="button" class="ac-tile" onclick="${act}"><span class="ac-ic">${ic(i,22)}<i>${ic('plus',12)}</i></span><b>${l}</b><small>${sub}</small></button>`).join('')}
        </div>
      </section>`;
  else if(adminTab==='telegram') body = `
      <section class="card tg-card" style="display:flex;flex-direction:column;gap:12px">
        <h2 class="card-title">${TG_SVG} Telegram bot</h2>
        <p class="page-sub">Players open the bot once, tap <b>Start</b> and share their phone number. It's matched with the number saved for them. They then get fixtures, results, standings, deadlines and reminders privately. Each player's profile also has a <b>Link Telegram</b> button.</p>
        <div class="link-box"><input class="form-input" readonly value="${TG_BOT_LINK}" aria-label="Bot link" onclick="this.select()"><button type="button" class="btn btn-primary" onclick="copyText('${TG_BOT_LINK}')">${ic('copy',16)}<span>Copy link</span></button></div>
        <div id="tgStatus" class="tg-status"><span class="text-sm text-muted">Checking who has linked…</span></div>
      </section>`;
  else if(adminTab==='branding') body = `
      <section class="card" style="display:flex;flex-direction:column;gap:14px">
        <h2 class="card-title">Branding</h2>
        <div class="flex gap-16" style="align-items:center;flex-wrap:wrap">
          ${communityMark(72)}
          <div><div class="brand-name" style="font-size:24px">${esc(commName())}</div>${commTag()?`<div class="brand-sub">${esc(commTag())}</div>`:''}</div>
          <div class="cover-thumb" style="${cssUrl(heroSlides()[0]?.image)?`background-image:${cssUrl(heroSlides()[0].image)}`:''}">${heroSlides().length?'':'<span>Default banner</span>'}</div>
        </div>
        <div class="qa-grid">
          ${qa('image','Logo','Sidebar, header and exports',"openCommunityLogoModal()")}
          ${qa('square-pen','Name','Name and the line under it',"openNameModal()")}
          ${qa('images','Dashboard slideshow',`${slideItems().length} of ${SLIDE_MAX} pictures behind the title`,"openSlidesModal()")}
          ${qa('image','Sidebar picture','Behind Play · Compete · Belong',"openSideCardModal()")}
          ${qa('image','Hall of Fame picture','Top of the Hall of Fame',"openPicModal('hofcover')")}
          ${qa('trophy','Hall of Fame trophy','The turning trophy icon',"openHofTrophyModal()")}
        </div>
        <details class="size-table">
          <summary>Recommended image sizes</summary>
          <dl>${Object.values(IMG_SIZES).map(x=>`<div><dt>${x.label}</dt><dd><b>${x.w} × ${x.h} px</b><span>${x.ratio}</span></dd></div>`).join('')}</dl>
        </details>
      </section>`;
  else if(adminTab==='organisers') body = organisersCardHTML();
  else if(adminTab==='year') body = yearReviewHTML();
  else body = `
      <section class="card" style="display:flex;flex-direction:column;gap:12px">
        <h2 class="card-title">Backup</h2>
        <p class="page-sub">Download everything (players, tournaments, results, Hall of Fame) as one file, or restore from a file you saved.</p>
        <div class="toolbar-actions">
          <button type="button" class="btn btn-secondary" onclick="exportData()">${ic('download',16)}<span>Export backup</span></button>
          <button type="button" class="btn btn-secondary" onclick="document.getElementById('importFile').click()">${ic('upload',16)}<span>Import backup</span></button>
          <input type="file" id="importFile" style="display:none" accept=".json,application/json" onchange="importData(event)">
        </div>
      </section>`;
  main.innerHTML = `
    <div class="adm-head">
      <span class="admin-indicator">Admin mode</span><span class="page-sub">Changes appear for everyone instantly</span>
      <button type="button" class="btn btn-secondary btn-sm adm-out" onclick="signOut()">${ic('log-out',16)}<span>Sign out</span></button>
    </div>
    <nav class="adm-tabs" role="tablist" aria-label="Admin sections">${tabs.map(([k,l,i])=>`<button type="button" role="tab" aria-selected="${adminTab===k}" class="${adminTab===k?'active':''}" onclick="adminTab='${k}'; renderAdmin()">${ic(i,18)}<span>${l}</span></button>`).join('')}</nav>
    <div class="adm-body">${body}</div>`;
  if(adminTab==='organisers') renderOrganiserList();
}
let adminTab = 'overview';
function _unusedAdminEnd(){
  renderOrganiserList();
}

function openCommunityLogoModal(){
  if(!isAdmin()){ toast('Admin access required', true); return }
  const st = STORE.settings || {};
  openModal(`
    <div class="modal-head"><div class="modal-title">Community logo</div><button type="button" class="btn btn-ghost btn-icon" onclick="closeModal()" aria-label="Close">${ICON_X}</button></div>
    <div class="modal-body">
      ${imageFieldHTML('clogo', 'Logo', 'PNG with a transparent background works best. Drag and zoom to fit it in the square. Remove it to go back to the default mark.')}
    </div>
    <div class="modal-foot">
      <button type="button" class="btn btn-secondary" onclick="closeModal()">Cancel</button>
      <button type="button" class="btn btn-primary" onclick="saveCommunityLogo()">Save logo</button>
    </div>`);
  initImageField('clogo', LOGO_OPTS, st.logo ? {image:st.logo, src:st.logoSrc, crop:st.logoCrop} : null);
}
const COVER_OPTS = {shape:'wide', fit:'cover', aspect:3, out:1500, maxChars:230000, srcMax:2000, keepSrc:false, rec:IMG_SIZES.cover};
function openCoverModal(){
  if(!isAdmin()){ toast('Admin access required', true); return }
  openModal(`
    <div class="modal-head"><div class="modal-title">Dashboard cover picture</div><button type="button" class="btn btn-ghost btn-icon" onclick="closeModal()" aria-label="Close">${ICON_X}</button></div>
    <div class="modal-body">
      ${imageFieldHTML('cover', 'Cover picture', 'A wide photo works best, like a team shot or a match screenshot. Drag and zoom to frame it. A dark blue shade is added on the left so the title stays readable, and phones show the middle of the picture.', true)}
    </div>
    <div class="modal-foot">
      <button type="button" class="btn btn-secondary" onclick="closeModal()">Cancel</button>
      <button type="button" class="btn btn-primary" onclick="saveCoverFromModal()">Save cover</button>
    </div>`, 'lg');
  initImageField('cover', COVER_OPTS, STORE.cover?.image ? {image:STORE.cover.image} : null);
}
const SIDE_OPTS = {shape:'wide', fit:'cover', aspect:1.2, out:720, maxChars:200000, srcMax:1600, keepSrc:false, rec:IMG_SIZES.side};
function openSideCardModal(){
  if(!isAdmin()){ toast('Admin access required', true); return }
  openModal(`
    <div class="modal-head"><div class="modal-title">Sidebar card picture</div><button type="button" class="btn btn-ghost btn-icon" onclick="closeModal()" aria-label="Close">${ICON_X}</button></div>
    <div class="modal-body">
      ${imageFieldHTML('side', 'Picture behind "Play · Compete · Belong"', 'A team photo or trophy shot works well. A dark blue shade is added so the words stay readable. Remove it to go back to plain navy.', true)}
    </div>
    <div class="modal-foot">
      <button type="button" class="btn btn-secondary" onclick="closeModal()">Cancel</button>
      <button type="button" class="btn btn-primary" onclick="saveSideCardFromModal()">Save picture</button>
    </div>`);
  initImageField('side', SIDE_OPTS, STORE.sidecard?.image ? {image:STORE.sidecard.image} : null);
}
function saveSideCardFromModal(){
  const v = imageFieldValue('side');
  if(v===undefined){ closeModal(); return }
  saveSideCard(v ? v.image : null);
  closeModal(); rerender();
  toast(v ? 'Sidebar picture updated' : 'Sidebar picture removed');
}
function saveCoverFromModal(){
  const v = imageFieldValue('cover');
  if(v===undefined){ closeModal(); return }
  saveCover(v ? v.image : null);
  closeModal();
  rerender();
  toast(v ? 'Cover picture updated' : 'Cover picture removed · back to the default banner');
}

function openNameModal(){
  if(!isAdmin()){ toast('Admin access required', true); return }
  openModal(`
    <div class="modal-head"><div class="modal-title">Community name</div><button type="button" class="btn btn-ghost btn-icon" onclick="closeModal()" aria-label="Close">${ICON_X}</button></div>
    <div class="modal-body">
      <div class="form-group"><label class="form-label" for="c_name">Name</label><input class="form-input" id="c_name" maxlength="24" value="${esc(commName())}" placeholder="e.g. MG EFOOTBALL" oninput="previewName()"></div>
      <div class="form-group"><label class="form-label" for="c_tag">Line under the name (optional)</label><input class="form-input" id="c_tag" maxlength="40" value="${esc(commTag())}" placeholder="e.g. eFOOTBALL COMMUNITY" oninput="previewName()"></div>
      <div class="name-preview" aria-hidden="true">${communityMark(44)}<div><div class="brand-name" id="np_name"></div><div class="brand-sub" id="np_tag"></div></div></div>
      <div class="text-sm text-muted" style="margin-top:12px">Shown in the sidebar, the dashboard banner, the footer and every exported image. Capital letters look best on the banner.</div>
    </div>
    <div class="modal-foot">
      <button type="button" class="btn btn-ghost" style="margin-right:auto" onclick="c_name.value='MG EFOOTBALL';c_tag.value='eFOOTBALL COMMUNITY';previewName()">Use default</button>
      <button type="button" class="btn btn-secondary" onclick="closeModal()">Cancel</button>
      <button type="button" class="btn btn-primary" onclick="saveName()">Save name</button>
    </div>`);
  previewName();
}
function previewName(){
  document.getElementById('np_name').textContent = document.getElementById('c_name').value.trim() || 'MG EFOOTBALL';
  document.getElementById('np_tag').textContent = document.getElementById('c_tag').value.trim();
}
function saveName(){
  const name = document.getElementById('c_name').value.trim().replace(/\s+/g,' ');
  const tagline = document.getElementById('c_tag').value.trim().replace(/\s+/g,' ');
  if(!name){ toast('Enter a community name', true); return }
  saveSettings({name, tagline});
  closeModal(); rerender(); toast('Community name updated');
}

function saveCommunityLogo(){
  const v = imageFieldValue('clogo');
  if(v===undefined){ closeModal(); return }
  if(v===null) saveSettings({logo:null, logoSrc:null, logoCrop:null, appIcons:null});
  else saveSettings({logo:v.image, logoSrc:v.src, logoCrop:v.crop});
  scheduleOffload(800);
  closeModal();
  rerender();
  toast(v ? 'Community logo updated' : 'Community logo removed');
}

/* =========================
   ADMIN PIN LOCK
   Admin tools stay locked until the organiser PIN is entered in this tab.
   Only a salted SHA-256 hash is stored: shared mode under data/private (organisers-only),
   local mode in this browser. Unlock lasts for this browser tab session.
   ========================= */
const PIN_DOC = 'data/private/config/pin';
const SS = {
  get(k){ try{ return sessionStorage.getItem('mec_'+k) }catch{ return null } },
  set(k,v){ try{ v===null ? sessionStorage.removeItem('mec_'+k) : sessionStorage.setItem('mec_'+k, v) }catch{} }
};
let pinFails = 0, pinBlockedUntil = 0;

async function hashPin(pin, salt){
  const data = new TextEncoder().encode(`milandhoo:${salt}:${pin}`);
  if(window.crypto && crypto.subtle){
    const buf = await crypto.subtle.digest('SHA-256', data);
    return [...new Uint8Array(buf)].map(b=>b.toString(16).padStart(2,'0')).join('');
  }
  let h = 2166136261; for(const b of data){ h ^= b; h = Math.imul(h, 16777619) >>> 0 } return 'f'+h.toString(16);
}
function randomSalt(){ const a = new Uint8Array(12); (window.crypto||{}).getRandomValues ? crypto.getRandomValues(a) : a.forEach((_,i)=>a[i]=Math.random()*256|0); return [...a].map(b=>b.toString(16).padStart(2,'0')).join('') }
const validPin = p => /^\d{4,8}$/.test(p);

function canManage(){ return !!STORE.admin }
function isUnlocked(){ return !!STORE.live }

function loadPinShared(db){
  STORE.pinLoaded = false;
  db.doc(PIN_DOC).onSnapshot(snap=>{
    STORE.pin = snap.exists ? clone(snap.data()) : null;
    STORE.pinLoaded = true;
    if(STORE.loaded.players && STORE.loaded.tournaments) scheduleRender();
  }, ()=>{ STORE.pinLoaded = true; scheduleRender() });
}
function loadPinLocal(){ STORE.pin = LS.get('pin', null); STORE.pinLoaded = true }
function storePin(pin){
  STORE.pin = pin;
  if(STORE.mode==='shared') queueWrite(PIN_DOC, ()=> pin ? STORE.db.doc(PIN_DOC).set(clone(pin)) : STORE.db.doc(PIN_DOC).delete());
  else LS.set('pin', pin);
}

async function createPin(){
  const a = document.getElementById('pin_new').value.trim(), b = document.getElementById('pin_conf').value.trim();
  if(!validPin(a)){ toast('Use 4 to 8 digits for the PIN', true); return }
  if(a!==b){ toast('The two PINs do not match', true); return }
  const salt = randomSalt(), hash = await hashPin(a, salt);
  storePin({salt, hash, setAt:new Date().toISOString()});
  SS.set('unlock', hash);
  toast('PIN created · admin unlocked');
  rerender();
}
async function unlockAdmin(){
  const input = document.getElementById('pin_enter');
  if(Date.now() < pinBlockedUntil){ toast(`Too many wrong tries. Wait ${Math.ceil((pinBlockedUntil-Date.now())/1000)} seconds.`, true); return }
  const pin = input.value.trim();
  if(!pin) { input.focus(); return }
  const hash = await hashPin(pin, STORE.pin.salt);
  if(hash===STORE.pin.hash){ pinFails = 0; SS.set('unlock', hash); toast('Admin unlocked'); rerender(); return }
  pinFails++; input.value = ''; input.focus();
  if(pinFails>=5){ pinBlockedUntil = Date.now()+30000; pinFails = 0; toast('Wrong PIN 5 times. Try again in 30 seconds.', true) }
  else toast(`Wrong PIN. ${5-pinFails} tr${5-pinFails===1?'y':'ies'} left before a short pause.`, true);
}
function lockAdmin(){ SS.set('unlock', null); closeModal(); toast('Admin locked'); navigate('admin') }

function openChangePin(){
  openModal(`
    <div class="modal-head"><div class="modal-title">Change admin PIN</div><button type="button" class="btn btn-ghost btn-icon" onclick="closeModal()" aria-label="Close">${ICON_X}</button></div>
    <div class="modal-body">
      <div class="form-group"><label class="form-label" for="cp_old">Current PIN</label><input class="form-input pin-input" type="password" inputmode="numeric" autocomplete="off" maxlength="8" id="cp_old"></div>
      <div class="form-group"><label class="form-label" for="cp_new">New PIN (4–8 digits)</label><input class="form-input pin-input" type="password" inputmode="numeric" autocomplete="off" maxlength="8" id="cp_new"></div>
      <div class="form-group"><label class="form-label" for="cp_conf">Repeat new PIN</label><input class="form-input pin-input" type="password" inputmode="numeric" autocomplete="off" maxlength="8" id="cp_conf" onkeydown="if(event.key==='Enter')changePin()"></div>
      <div class="text-sm text-muted">${STORE.mode==='shared'?'The new PIN works for every organiser. Anyone unlocked with the old PIN is locked out until they enter the new one.':'The new PIN is saved in this browser.'}</div>
    </div>
    <div class="modal-foot"><button type="button" class="btn btn-secondary" onclick="closeModal()">Cancel</button><button type="button" class="btn btn-primary" onclick="changePin()">Change PIN</button></div>`);
  setTimeout(()=>document.getElementById('cp_old')?.focus(), 50);
}
async function changePin(){
  const old = document.getElementById('cp_old').value.trim(), np = document.getElementById('cp_new').value.trim(), conf = document.getElementById('cp_conf').value.trim();
  if(await hashPin(old, STORE.pin.salt) !== STORE.pin.hash){ toast('Current PIN is wrong', true); return }
  if(!validPin(np)){ toast('Use 4 to 8 digits for the new PIN', true); return }
  if(np!==conf){ toast('The new PINs do not match', true); return }
  const salt = randomSalt(), hash = await hashPin(np, salt);
  storePin({salt, hash, setAt:new Date().toISOString()});
  SS.set('unlock', hash);
  closeModal(); rerender(); toast('PIN changed');
}
async function resetPin(){
  const ok = await confirmDialog('Reset admin PIN', 'Remove the current PIN? The next organiser to open the Admin Panel will be asked to create a new one.', 'Reset PIN');
  if(!ok) return;
  storePin(null); SS.set('unlock', null); rerender(); toast('PIN removed · create a new one');
}

/* Returns true when it rendered a gate instead of the admin panel. */
function renderPinGate(main, mark){
  if(STORE.mode==='shared' && !STORE.pinLoaded){
    main.innerHTML = `<div class="card empty"><div class="empty-title">Checking admin lock…</div></div>`; return true;
  }
  if(!STORE.pin || !STORE.pin.hash){
    main.innerHTML = `
      <div class="login-wrap"><div class="login-card">
        <div class="login-brand">${mark}<h1>Create admin PIN</h1><p>Set a 4–8 digit PIN. You'll need it to open the Admin Panel and to edit players, tournaments and results.</p></div>
        <div class="form-group"><label class="form-label" for="pin_new">New PIN</label><input class="form-input pin-input" type="password" inputmode="numeric" autocomplete="off" maxlength="8" id="pin_new" placeholder="••••"></div>
        <div class="form-group"><label class="form-label" for="pin_conf">Repeat PIN</label><input class="form-input pin-input" type="password" inputmode="numeric" autocomplete="off" maxlength="8" id="pin_conf" placeholder="••••" onkeydown="if(event.key==='Enter')createPin()"></div>
        <button type="button" class="btn btn-primary btn-block" onclick="createPin()">Create PIN and unlock</button>
        <div class="text-xs text-muted" style="text-align:center;margin-top:14px">${STORE.mode==='shared'?'Every organiser uses this same PIN. You can change it later in the Admin Panel.':'Saved in this browser. You can change it later in the Admin Panel.'}</div>
      </div></div>`;
    setTimeout(()=>document.getElementById('pin_new')?.focus(), 50);
    return true;
  }
  if(!isUnlocked()){
    main.innerHTML = `
      <div class="login-wrap"><div class="login-card">
        <div class="login-brand">${mark}<h1>Admin locked</h1><p>Enter the organiser PIN to manage players, tournaments and results.</p></div>
        <div class="form-group"><label class="form-label" for="pin_enter">PIN</label><input class="form-input pin-input" type="password" inputmode="numeric" autocomplete="off" maxlength="8" id="pin_enter" placeholder="••••" onkeydown="if(event.key==='Enter')unlockAdmin()"></div>
        <button type="button" class="btn btn-primary btn-block" onclick="unlockAdmin()">Unlock</button>
        <div class="text-xs text-muted" style="text-align:center;margin-top:14px">Forgot the PIN? ${STORE.mode==='shared' ? (STORE.owner ? `As the page owner you can <button type="button" class="btn-link" style="font-size:12px" onclick="resetPin()">reset it</button>.` : 'Ask the page owner to reset it.') : 'It can only be removed by clearing this site\'s data in your browser.'}</div>
      </div></div>`;
    setTimeout(()=>document.getElementById('pin_enter')?.focus(), 50);
    return true;
  }
  return false;
}

function exportData(){
  const data = { app:'milandhoo-efootball', players: STORE.players, tournaments: STORE.tournaments, hallOfFame: STORE.hof, phones: STORE.phones, settings:{community:STORE.settings, cover:STORE.cover, slides:STORE.slides, sidecard:STORE.sidecard, hofcover:STORE.hofcover}, exportedAt: new Date().toISOString() };
  saveFile(`milandhoo-backup-${new Date().toISOString().slice(0,10)}.json`, JSON.stringify(data, null, 2));
}

function importData(e){
  const file = e.target.files[0];
  e.target.value = '';
  if(!file) return;
  const reader = new FileReader();
  reader.onload = async ev=>{
    let data;
    try{ data = JSON.parse(ev.target.result) }catch{ toast('That file is not a valid backup (.json)', true); return }
    if(!Array.isArray(data.players) || !Array.isArray(data.tournaments)){ toast('That file is not a backup from this app', true); return }
    const ok = await confirmDialog('Import backup', `Replace current data with ${data.players.length} players and ${data.tournaments.length} tournaments from this backup? Anything not in the backup will be removed.`, 'Import');
    if(!ok) return;
    const validId = id => typeof id==='string' && /^[A-Za-z0-9_\-.~:@+]{1,120}$/.test(id) && id!=='.' && id!=='..';
    const players = data.players.filter(p=>p && validId(p.id) && p.name);
    const tournaments = data.tournaments.filter(t=>t && validId(t.id) && t.name).map(migrateTournament);
    DB.set('players', players);
    DB.sys = true; try{ DB.set('tournaments', tournaments) } finally { DB.sys = false }
    if(Array.isArray(data.hallOfFame)) DB.set('hof', data.hallOfFame.filter(h=>h && validId(h.id) && (h.playerId || h.playerName)).sort(hofSort));
    if(data.phones && typeof data.phones==='object') Object.entries(data.phones).forEach(([pid, ph])=>{ if(validId(pid) && typeof ph==='string' && players.some(p=>p.id===pid)) setPhone(pid, ph.slice(0,24)) });
    if(data.settings && typeof data.settings==='object'){
      const st = data.settings;
      if(st.community && typeof st.community==='object'){ STORE.settings = clone(st.community); queueWrite('settings/community', ()=>STORE.db.doc('settings/community').set(clone(STORE.settings))) }
      ['cover','sidecard','hofcover'].forEach(k=>{ const v = st[k]; if(v && typeof v.image==='string' && isImgSrc(v.image)) savePicDoc(k, v.image) });
      if(Array.isArray(st.slides?.items)) saveSlides(st.slides.items.filter(x=>x && validId(String(x.id)) && typeof x.image==='string' && isImgSrc(x.image)).slice(0, SLIDE_MAX).map(x=>({id:String(x.id), image:x.image, name:String(x.name||'').slice(0,40)})));
    }
    rerender();
    toast('Backup imported');
  };
  reader.readAsText(file);
}

/* Older backups stored group stats by hand and fixtures without ids. */
function migrateTournament(t){
  (t.fixtures||[]).forEach(f=>{ if(!f.id) f.id = uid(); delete f.previousStats; delete f.played });
  if(t.format==='league' && t.groupsDrawn && !(t.fixtures||[]).length) t.fixtures = buildFixtures(t);
  if(t.knockoutBracket) propagateBracket(t.knockoutBracket);
  return t;
}

/* Shorter search hint on narrow phones, so it isn't cut off. */
(function(){
  const set = ()=>{ const el = document.getElementById('globalSearch'); if(!el) return;
    el.placeholder = window.innerWidth < 400 ? 'Search players, tournaments' : 'Search players or tournaments…';
    if(window.innerWidth < 340) el.placeholder = 'Search…' };
  set(); window.addEventListener('resize', set, {passive:true});
})();

/* =========================
   THEME: Light, Dark, or Auto (follows the phone). Saved on this device.
   The page <head> applies it before first paint; this keeps it in sync afterwards.
   ========================= */
const THEME_MQ = window.matchMedia ? matchMedia('(prefers-color-scheme: dark)') : null;
function themeMode(){ try{ return localStorage.getItem('mg-theme') || 'auto' }catch{ return 'auto' } }
function applyTheme(){
  const m = themeMode(), dark = m==='dark' || (m==='auto' && !!THEME_MQ?.matches);
  const root = document.documentElement;
  root.dataset.theme = dark ? 'dark' : 'light';
  root.dataset.themeMode = m;
  const meta = document.querySelector('meta[name="theme-color"]');
  if(meta) meta.setAttribute('content', dark ? '#0A1120' : '#0B1B3F');
  document.querySelectorAll('[data-theme-opt]').forEach(b=>{ const on = b.dataset.themeOpt===m; b.classList.toggle('on', on); b.setAttribute('aria-checked', on) });
}
function setThemeMode(m){
  try{ localStorage.setItem('mg-theme', m) }catch{}
  document.documentElement.classList.add('theme-anim');
  applyTheme();
  setTimeout(()=>document.documentElement.classList.remove('theme-anim'), 400);
}
THEME_MQ?.addEventListener?.('change', ()=>{ if(themeMode()==='auto') applyTheme() });
applyTheme();
/* Search boxes: a clear (×) button appears while something is typed; one tap empties the box. */
function searchClearSync(input){
  const box = input.closest('.search-box'); if(!box) return;
  let btn = box.querySelector('.sx-clear');
  if(!btn){
    btn = document.createElement('button');
    btn.type = 'button'; btn.className = 'sx-clear'; btn.setAttribute('aria-label', 'Clear search');
    btn.innerHTML = '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>';
    btn.addEventListener('mousedown', e=>e.preventDefault());
    btn.addEventListener('click', e=>{ e.preventDefault(); e.stopPropagation(); const i = box.querySelector('input'); i.value = ''; i.dispatchEvent(new Event('input', {bubbles:true})); i.focus(); });
    box.appendChild(btn);
  }
  box.classList.toggle('filled', !!input.value);
}
document.addEventListener('input', e=>{ if(e.target.matches?.('.search-box input')) searchClearSync(e.target) }, true);
new MutationObserver(()=>document.querySelectorAll('.search-box input').forEach(i=>{ if(i.value || i.closest('.search-box').classList.contains('filled')) searchClearSync(i) }))
  .observe(document.getElementById('main') || document.body, {childList:true, subtree:true});
setInterval(()=>{ if(isAdmin()) STORE.tournaments.filter(t=>t.status==='active').forEach(t=>processDeadline(t.id)) }, 30000);

/* =========================
   TOURNAMENT SELF-REGISTRATION + SQUAD SCREENSHOTS
   Players pick their profile, confirm it's them and (the first time) attach a squad screenshot.
   The "squads" server function checks everything and saves it: the registration in the database,
   the screenshot in the app's storage and on the player's profile, where everyone can see it.
   The app only shows "Registration Successful" after the server confirms it was all saved.
   ========================= */
// Organiser contact for players without a profile: +960 7376040 on Telegram.
const ADMIN_TG_CONTACT = 'https://t.me/+9607376040';
const SQ_MAX_MB = 10;
const SQ_TYPES = ['image/png','image/jpeg','image/webp'];
const SQ = {flow:null};

async function sqCall(body, organiser=false){
  const headers = {'Content-Type':'application/json', apikey:SUPABASE_KEY};
  if(organiser && AUTH.sb){ const {data:{session}} = await AUTH.sb.auth.getSession(); if(session) headers.Authorization = 'Bearer ' + session.access_token }
  let r;
  try{ r = await fetch(`${SUPABASE_URL}/functions/v1/squads`, {method:'POST', headers, body:JSON.stringify(body)}) }
  catch{ return {ok:false, error:"Couldn't connect. Check your internet and try again.", code:'network'} }
  const j = await r.json().catch(()=>null);
  return j || {ok:false, error:`The server didn't answer properly (${r.status}). Please try again.`, code:'server'};
}

/* ---------- tournament rules ---------- */
const regDeadlineMs = t => t?.regDeadline ? deadlineMsOf(t.regDeadline) : NaN;
const regDeadlinePassed = t => Number.isFinite(regDeadlineMs(t)) && Date.now() > regDeadlineMs(t);
const regEnabled = t => !!(t && !isFriendly(t) && t.selfReg);
const regOpen = t => regEnabled(t) && t.status==='open' && !regDeadlinePassed(t);
const selfRegCount = t => (t.registrations||[]).filter(r=>r.self).length;

/* Banner on the tournament page (all tabs) while self-registration is on. */
function regBannerHTML(t){
  if(!regEnabled(t) || (t.status!=='open' && t.status!=='draft')) return '';
  const n = (t.registrations||[]).length, dl = t.regDeadline;
  if(t.status==='draft') return isAdmin() ? `<div class="reg-banner muted"><div class="reg-banner-ic">${ICON.users}</div><div class="reg-banner-info"><div class="reg-banner-title">Player registration is on</div><div class="reg-banner-sub">Players can register once you set the status to Open.</div></div></div>` : '';
  if(regDeadlinePassed(t)) return `<div class="reg-banner closed"><div class="reg-banner-ic">${ICON.calendar}</div><div class="reg-banner-info"><div class="reg-banner-title">Registration closed</div><div class="reg-banner-sub">${n} player${n===1?'':'s'} registered · closed ${fmtDateTime(dl)}</div></div></div>`;
  return `<div class="reg-banner">
    <div class="reg-banner-ic">${ICON.users}</div>
    <div class="reg-banner-info"><div class="reg-banner-kicker">Registration open</div><div class="reg-banner-title">Join ${esc(t.name)}</div>
      <div class="reg-banner-sub">${n} registered${dl ? ` · closes <b>${fmtDateTime(dl)}</b>` : ''}</div>${dl ? `<div class="reg-cd">${cdHTML(dl)}</div>` : ''}</div>
    <button type="button" class="btn btn-primary reg-cta" onclick="openRegisterFlow('${t.id}')">Register for Tournament</button>
  </div>`;
}

/* ---------- tournament form fields (create + edit) ---------- */
function regSettingsHTML(prefix, t){
  if(t && isFriendly(t)) return '';
  const on = !!t?.selfReg, n = t ? selfRegCount(t) : 0;
  return `<div class="card mt-16 reg-set" style="background:var(--surface-2);padding:16px">
    <label class="reg-switch">
      <input type="checkbox" id="${prefix}_selfreg" ${on?'checked':''} onchange="document.getElementById('${prefix}_regopts').classList.toggle('hidden', !this.checked)">
      <span class="reg-switch-ui" aria-hidden="true"></span>
      <span><b>Player registration</b><span class="text-sm text-muted">Players register themselves: they pick their profile and attach a squad screenshot.</span></span>
    </label>
    <div id="${prefix}_regopts" class="${on?'':'hidden'}" style="margin-top:14px">
      <div class="form-group" style="margin-bottom:8px"><label class="form-label" for="${prefix}_regdl_d">Registration closes (optional)</label>${dtField(prefix+'_regdl', t?.regDeadline || '')}</div>
      <div class="text-xs text-muted">Open while the tournament status is <b>Open</b>, until you start the tournament${t && !t._new ? ` · ${n} registered through the app so far` : ''}.</div>
    </div>
  </div>`;
}
function readRegSettings(prefix, t){
  const box = document.getElementById(prefix+'_selfreg'); if(!box) return;
  if(box.checked) t.selfReg = true; else delete t.selfReg;
  const dl = readDT(prefix+'_regdl');
  if(box.checked && dl) t.regDeadline = dl; else delete t.regDeadline;
}

/* ---------- player flow: 1 pick profile, 2 confirm + squad ---------- */
function openRegisterFlow(tid){
  const t = STORE.tournaments.find(x=>x.id===tid);
  if(!t) return;
  if(!regOpen(t)){ toast(regDeadlinePassed(t) ? 'The registration deadline has passed' : 'Registration is not open', true); return }
  SQ.flow = {tid, step:'pick', q:'', pid:null, squad:null, change:false, file:null, preview:'', confirm:false, err:'', busy:false};
  renderRegFlow();
}
function regSteps(step){
  const i = step==='pick' ? 0 : 1;
  return `<ol class="sq-steps" aria-label="Steps">${['Your profile','Confirm & squad'].map((l,k)=>`<li class="${k<i?'done':k===i?'on':''}"><span>${k<i?ic('check',14):k+1}</span>${l}</li>`).join('')}</ol>`;
}
function renderRegFlow(){
  const f = SQ.flow; if(!f) return;
  const t = STORE.tournaments.find(x=>x.id===f.tid); if(!t){ closeModal(); return }
  const p = f.pid ? STORE.players.find(x=>x.id===f.pid) : null;
  const err = f.err ? `<div class="sq-err" role="alert">${esc(f.err)}</div>` : '';
  let body = '', foot = '';
  if(f.step==='pick'){
    body = `<p class="sq-lead">Find your player profile.</p>
      <input class="form-input sq-search" id="sqQ" type="search" placeholder="Search your name" autocomplete="off" enterkeyhint="search" value="${esc(f.q)}" oninput="SQ.flow.q=this.value;sqFilter()">
      <div class="sq-list" id="sqList" role="listbox" aria-label="Player profiles">${sqListHTML(t)}</div>
      <div class="sq-missing">
        <div class="sq-missing-ic">?</div>
        <div><b>Can't find your player profile?</b><span>You need a player profile to join this tournament. Contact an admin to get your profile added.</span></div>
        <a class="btn btn-secondary sq-tg" href="${ADMIN_TG_CONTACT}" target="_blank" rel="noopener noreferrer">${TG_SVG} Contact Admin on Telegram</a>
      </div>${err}`;
  } else if(f.step==='confirm'){
    const useSaved = f.squad && !f.change;
    const dropBox = f.preview
        ? `<div class="sq-prev"><img src="${f.preview}" alt="Your squad screenshot preview" onclick="window.open(SQ.flow.preview,'_blank','noopener')">
            <div class="sq-prev-bar"><span class="text-sm">${esc(f.file.name)} · ${f.file.size<1048576 ? Math.max(1,Math.round(f.file.size/1024))+' KB' : (f.file.size/1048576).toFixed(1)+' MB'}</span><label class="btn btn-secondary btn-sm">Replace<input type="file" accept="image/png,image/jpeg,image/webp" hidden onchange="sqPick(this)"></label></div></div>`
        : `<label class="sq-drop" ondragover="event.preventDefault();this.classList.add('over')" ondragleave="this.classList.remove('over')" ondrop="event.preventDefault();this.classList.remove('over');sqPick(event.dataTransfer)">
            <input type="file" accept="image/png,image/jpeg,image/webp" hidden onchange="sqPick(this)">
            <span class="sq-drop-ic">${ICON.image}</span><b>${f.squad ? 'Upload your new squad' : 'Attach squad screenshot'}</b><span class="text-sm text-muted">PNG, JPG or WEBP · up to ${SQ_MAX_MB} MB</span></label>`;
    // A player with a squad from an earlier tournament: it is already attached; they only say whether it changed.
    const squadBox = f.squad ? `
      <div class="sq-saved sq-saved-big ${useSaved?'':'dim'}"><img src="${esc(f.squad.url)}" alt="Your saved squad" onclick="window.open('${esc(f.squad.url)}','_blank','noopener')">
        <div class="sq-saved-info"><b>${useSaved ? ic('circle-check',16)+' Squad attached' : 'Your previous squad'}</b><span>From your last registration · ${fmtDate(f.squad.at)}</span></div></div>
      <div class="sq-q"><span class="sq-q-h">Has your squad changed since then?</span>
        <div class="sq-q-opts" role="radiogroup">
          <button type="button" role="radio" aria-checked="${useSaved}" class="sq-q-o ${useSaved?'on':''}" onclick="SQ.flow.change=false;SQ.flow.file=null;if(SQ.flow.preview)URL.revokeObjectURL(SQ.flow.preview);SQ.flow.preview='';SQ.flow.err='';renderRegFlow()">${ic('check',18)}<span><b>No, use this squad</b><small>Nothing to upload</small></span></button>
          <button type="button" role="radio" aria-checked="${!useSaved}" class="sq-q-o ${!useSaved?'on':''}" onclick="SQ.flow.change=true;SQ.flow.err='';renderRegFlow()">${ic('upload',18)}<span><b>Yes, upload a new one</b><small>It replaces the old screenshot</small></span></button>
        </div>
      </div>
      ${useSaved ? '' : dropBox}` : dropBox;
    body = `<div class="sq-who big">${renderAvatar(p, 52)}<div><span>Registering as</span><b>${esc(p?.name||'')}</b></div><button type="button" class="btn-link" onclick="sqBack()">Not you?</button></div>
      <div class="sq-sec"><div class="sq-sec-title">Squad screenshot${useSaved ? '' : ' <i>required</i>'}</div>${squadBox}
        ${f.squad ? (useSaved ? '' : `<p class="text-sm text-muted" style="margin:0">Your previous screenshot is removed and the new one shows on your profile.</p>`) : `<p class="text-sm text-muted" style="margin:0">A screenshot of your eFootball squad screen showing your starting XI. It appears on your public player profile.</p>`}
      </div>
      <label class="sq-confirm"><input type="checkbox" id="sqConfirm" ${f.confirm?'checked':''} onchange="SQ.flow.confirm=this.checked;sqSyncSubmit()"><span>I confirm I am <b>${esc(p?.name||'')}</b></span></label>
      ${f.busy ? `<div class="sq-progress"><div class="sq-bar"><i style="width:${f.pct||0}%"></i></div><span class="text-sm">${f.pct>=100 || !f.file ? 'Saving…' : `Uploading… ${f.pct||0}%`}</span></div>` : ''}${err}`;
    foot = `<button type="button" class="btn btn-secondary" ${f.busy?'disabled':''} onclick="sqBack()">Back</button><button type="button" class="btn btn-primary" id="sqSubmit" ${!sqCanSubmit()||f.busy?'disabled':''} onclick="sqSubmit()">${f.busy?'Registering…':'Register'}</button>`;
  } else if(f.step==='done'){
    body = `<div class="sq-done">
        <div class="sq-done-ic" aria-hidden="true">${ic('circle-check',40)}</div>
        <h3>Registration Successful!</h3>
        <p>You have successfully registered for <b>${esc(t.name)}</b>.${f.newSquad ? ' Your squad screenshot has been submitted and is on your profile.' : ''}</p>
        ${sqWho(p)}
      </div>
      <div id="sqTg">${typeof tgStatusHTML==='function' ? tgStatusHTML(f.pid) : ''}</div>`;
    if(typeof loadTgLinked==='function') loadTgLinked(true).then(()=>{ const el = document.getElementById('sqTg'); if(el) el.innerHTML = tgStatusHTML(f.pid) });
    foot = `<button type="button" class="btn btn-secondary" onclick="closeModal();openSquadModal('${f.pid}')">View my squad</button><button type="button" class="btn btn-primary" onclick="closeModal()">Done</button>`;
  }
  openModal(`
    <div class="modal-head"><div class="modal-title">${f.step==='done' ? 'Registered' : 'Register for Tournament'}</div><button class="btn btn-ghost btn-icon" onclick="closeModal()" aria-label="Close">${ICON_X}</button></div>
    <div class="modal-body sq-body">${f.step!=='done' ? `<div class="sq-tname">${tournamentLogo(t, 28)}<span>${esc(t.name)}</span></div>${regSteps(f.step)}` : ''}${body}</div>
    ${foot ? `<div class="modal-foot">${foot}</div>` : ''}`);
  if(f.step==='pick') setTimeout(()=>{ const i = document.getElementById('sqQ'); if(i && matchMedia('(hover:hover)').matches) i.focus() }, 30);
}
const sqWho = p => p ? `<div class="sq-who">${renderAvatar(p, 40)}<div><b>${esc(p.name)}</b><span>Your player profile</span></div></div>` : '';
const sqCanSubmit = () => { const f = SQ.flow; return !!(f && f.confirm && ((f.squad && !f.change) || f.file)) };
function sqSyncSubmit(){ const b = document.getElementById('sqSubmit'); if(b) b.disabled = !sqCanSubmit() || SQ.flow.busy }
function sqListHTML(t){
  const q = (SQ.flow?.q||'').trim().toLowerCase(), key = n => String(n||'').replace(/^mg\s+/i,'').toLowerCase();
  const list = STORE.players.filter(p=>!q || p.name.toLowerCase().includes(q)).sort((a,b)=>key(a.name).localeCompare(key(b.name)));
  if(!list.length) return `<div class="sq-none">No profile called “${esc(SQ.flow.q.trim())}”.</div>`;
  return list.map(p=>{
    const r = (t.registrations||[]).some(x=>x.playerId===p.id);
    return `<button type="button" class="sq-item ${r?'reg':''}" ${r ? 'disabled' : ''} onclick="sqChoose('${p.id}')" role="option">
      ${renderAvatar(p, 36)}<span class="sq-item-nm">${esc(p.name)}</span>${r ? `<span class="sq-tag">Registered</span>` : `<span class="sq-go" aria-hidden="true">›</span>`}</button>`;
  }).join('');
}
function sqFilter(){ const t = STORE.tournaments.find(x=>x.id===SQ.flow?.tid), box = document.getElementById('sqList'); if(t && box) box.innerHTML = sqListHTML(t) }
function sqBack(){
  const f = SQ.flow; if(!f || f.busy) return;
  if(f.preview) URL.revokeObjectURL(f.preview);
  Object.assign(f, {step:'pick', pid:null, squad:null, change:false, file:null, preview:'', confirm:false, err:''});
  renderRegFlow();
}
async function sqChoose(pid){
  const f = SQ.flow; if(!f || f.busy) return;
  f.err = ''; f.busy = true;
  const el = [...document.querySelectorAll('.sq-item')].find(b=>b.getAttribute('onclick')===`sqChoose('${pid}')`); if(el) el.classList.add('busy');
  const r = await sqCall({action:'check', tid:f.tid, pid});
  f.busy = false;
  if(SQ.flow!==f) return;
  if(!r.ok){ f.err = r.error; renderRegFlow(); return }
  Object.assign(f, {step:'confirm', pid, squad:r.squad || null, change:false, file:null, preview:'', confirm:false});
  renderRegFlow();
}
function sqPick(src){
  const f = SQ.flow; if(!f) return;
  const file = src?.files?.[0]; if(!file) return;
  f.err = '';
  if(!SQ_TYPES.includes(file.type) && !/\.(png|jpe?g|webp)$/i.test(file.name)) f.err = 'Only PNG, JPG or WEBP images can be attached.';
  else if(file.size > SQ_MAX_MB*1048576) f.err = `That image is ${(file.size/1048576).toFixed(1)} MB. The limit is ${SQ_MAX_MB} MB.`;
  else if(file.size < 2048) f.err = 'That file is too small to be a screenshot.';
  if(f.err){ renderRegFlow(); return }
  if(f.preview) URL.revokeObjectURL(f.preview);
  f.file = file; f.preview = URL.createObjectURL(file);
  const img = new Image();
  img.onload = ()=>{ if(img.naturalWidth < 300 || img.naturalHeight < 200){ f.err = 'That image is very small. Attach a full screenshot of your squad.'; f.file = null; URL.revokeObjectURL(f.preview); f.preview = '' } renderRegFlow() };
  img.onerror = ()=>{ f.err = "That file couldn't be opened as an image. Try another screenshot."; f.file = null; f.preview = ''; renderRegFlow() };
  img.src = f.preview;
}
function sqSubmit(){
  const f = SQ.flow; if(!f || f.busy || !sqCanSubmit()) return;
  f.busy = true; f.pct = 0; f.err = ''; renderRegFlow();
  const fd = new FormData();
  fd.append('tid', f.tid); fd.append('pid', f.pid); fd.append('confirm', '1');
  if(f.file && (f.change || !f.squad)) fd.append('file', f.file, f.file.name);
  const x = new XMLHttpRequest();
  x.open('POST', `${SUPABASE_URL}/functions/v1/squads`);
  x.setRequestHeader('apikey', SUPABASE_KEY);
  x.timeout = 120000;
  x.upload.onprogress = e=>{ if(e.lengthComputable && SQ.flow===f && f.file){ f.pct = Math.round(e.loaded/e.total*100); const bar = document.querySelector('.sq-bar i'), lab = document.querySelector('.sq-progress span'); if(bar) bar.style.width = f.pct+'%'; if(lab) lab.textContent = f.pct>=100 ? 'Saving…' : `Uploading… ${f.pct}%` } };
  const done = r=>{
    if(SQ.flow!==f) return;
    f.busy = false;
    if(r && r.ok){
      // Show it straight away; the live update from the server follows.
      const pl = STORE.players.find(p=>p.id===f.pid); if(pl && r.squad) pl.squad = {...(pl.squad||{}), ...r.squad};
      f.newSquad = !!r.newSquad; f.step = 'done'; if(f.preview) URL.revokeObjectURL(f.preview); f.preview = ''; f.file = null; renderRegFlow(); return;
    }
    f.err = r?.error || "Your registration couldn't be completed. Please try again.";
    if(r?.code==='already' || r?.code==='closed'){ f.step = 'pick' }
    renderRegFlow();
  };
  x.onload = ()=>{ let j = null; try{ j = JSON.parse(x.responseText) }catch{} done(j || {ok:false, error:`The server didn't answer properly (${x.status}). You're not registered yet. Please try again.`}) };
  x.onerror = ()=>done({ok:false, error:"The upload failed. Check your internet connection. You're not registered yet."});
  x.ontimeout = ()=>done({ok:false, error:"The upload took too long. Check your connection and try again. You're not registered yet."});
  x.send(fd);
}

/* ---------- squad screenshot on player profiles (public) ---------- */
/* Squad row at the bottom of a player card. No thumbnail: the full-size screenshots are large, and
   loading one per card would make the Players page slow on phones. */
function squadChipHTML(p){
  return p.squad?.url
    ? `<button type="button" class="sq-chip squad-row" onclick="openSquadModal('${p.id}')" aria-label="View ${esc(p.name)}'s squad"><span class="sq-chip-ic">${ICON.image}</span><b>Squad</b><span class="sq-chip-meta">Updated ${fmtDate(p.squad.at)}</span><span class="sq-go" aria-hidden="true">›</span></button>`
    : `<div class="sq-chip squad-row empty"><span class="sq-chip-ic">${ICON.image}</span><b>Squad</b><span class="sq-chip-meta">Not added yet</span></div>`;
}
function openSquadModal(pid){
  const p = STORE.players.find(x=>x.id===pid); if(!p) return;
  const sq = p.squad?.url ? p.squad : null;
  openModal(`
    <div class="modal-head"><div class="pm-head">${renderAvatar(p, 40)}<div style="min-width:0"><div class="modal-title">${esc(p.name)}</div><div class="text-sm text-muted">Squad screenshot</div></div></div><button class="btn btn-ghost btn-icon" onclick="closeModal()" aria-label="Close">${ICON_X}</button></div>
    <div class="modal-body">
      ${sq ? `<figure class="sq-figure">
          <a href="${esc(sq.url)}" target="_blank" rel="noopener noreferrer" title="Open full size"><img src="${esc(sq.url)}" alt="${esc(p.name)} squad"></a>
          <figcaption><span>Updated ${fmtDateTime(sq.at)}</span><a class="btn btn-secondary btn-sm" href="${esc(sq.url)}" target="_blank" rel="noopener noreferrer">Open full size</a>${isAdmin() ? `<button type="button" class="btn btn-ghost btn-sm" style="color:var(--danger-ink)" onclick="removeSquad('${pid}')">Remove</button>` : ''}</figcaption>
        </figure>`
      : `<div class="sq-empty"><span class="sq-drop-ic">${ICON.image}</span><b>No squad screenshot yet</b><span class="text-sm text-muted">It appears here when ${esc(p.name)} registers for a tournament.</span></div>`}
    </div>`, 'lg');
}
async function removeSquad(pid){
  const p = STORE.players.find(x=>x.id===pid);
  const ok = await confirmDialog('Remove squad screenshot', `Remove ${p?.name||'this player'}'s squad screenshot? They'll attach a new one next time they register.`, 'Remove');
  if(!ok) return;
  const r = await sqCall({action:'squad_remove', pid}, true);
  if(!r.ok){ toast(r.error || "Couldn't remove it", true); return }
  if(p) delete p.squad;
  toast('Squad screenshot removed'); rerender();
}

/* ---------- organiser: Players tab ---------- */
function regAdminBarHTML(t){
  if(!regEnabled(t)) return '';
  const n = selfRegCount(t);
  return `<div class="reg-admin">
    <span class="badge ${regOpen(t)?'badge-open':'badge-format'}">${regOpen(t) ? 'Registration open' : t.status==='draft' ? 'Opens when status is Open' : regDeadlinePassed(t) ? 'Registration closed' : 'Registration not open'}</span>
    <span class="text-sm text-muted">${n} registered themselves${t.regDeadline ? ` · closes ${fmtDateTime(t.regDeadline)}` : ''}</span>
  </div>`;
}
function squadCellHTML(t, r){
  const p = STORE.players.find(x=>x.id===r.playerId);
  if(!p?.squad?.url) return `<span class="text-muted text-sm">No squad</span>`;
  return `<button type="button" class="sq-thumb" onclick="openSquadModal('${r.playerId}')" aria-label="View ${esc(p.name)}'s squad"><img src="${esc(p.squad.url)}" alt="" loading="lazy"></button>`;
}
async function removeSelfRegistration(tid, pid){
  const r = await sqCall({action:'remove', tid, pid}, true);
  if(!r.ok){ toast(r.error || "Couldn't remove the registration", true); return false }
  return true;
}

/* =========================
   PERFORMANCE LAYER
   - Instant start: the last live data is kept on this device and shown at once,
     then replaced by live data. Organiser tools unlock only once live data is in,
     so nothing is ever saved from an older copy.
   - Pictures live in Supabase Storage (cached by the browser and the service
     worker) instead of inside the data, so pages load a few KB instead of MBs.
     Any picture still stored inline is moved there in the background.
   - Libraries load without blocking the page; the image-export library loads
     only when someone exports.
   ========================= */
const MEDIA_PREFIX = SUPABASE_URL + '/storage/v1/object/public/media/';
const isDataImg = v => typeof v==='string' && v.startsWith('data:image/');
const isMediaUrl = v => typeof v==='string' && v.startsWith(MEDIA_PREFIX) && /^[A-Za-z0-9_\-./]+$/.test(v.slice(MEDIA_PREFIX.length));
const isImgSrc = v => isMediaUrl(v) || isDataImg(v);
/* Extra <img> attributes: CORS for stored pictures (so exports can draw them), async decoding always. */
const imgAttrs = v => (isMediaUrl(v) ? ' crossorigin="anonymous"' : '') + ' decoding="async"';
/* A CSS url() only for pictures we trust and that can't break out of the quotes. */
const cssUrl = v => isImgSrc(v) && !/['"\\\n\r]/.test(v) ? `url('${v}')` : '';

/* ---- Script loading ---- */
function loadScript(src){
  return new Promise((resolve, reject)=>{
    const s = document.createElement('script');
    s.src = src; s.async = true; s.crossOrigin = 'anonymous';
    s.onload = ()=>resolve(); s.onerror = ()=>{ s.remove(); reject(new Error('load '+src)) };
    document.head.appendChild(s);
  });
}
const SUPABASE_JS = ['https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.js', 'https://unpkg.com/@supabase/supabase-js@2.45.4/dist/umd/supabase.js'];
function waitForSupabase(){
  if(window.supabase && typeof window.supabase.createClient==='function') return Promise.resolve(true);
  return new Promise(resolve=>{
    let done = false;
    const finish = ()=>{ if(done) return; done = true; resolve(!!(window.supabase && typeof window.supabase.createClient==='function')) };
    const fallback = ()=>{ if(done) return; loadScript(SUPABASE_JS[1]).then(finish, finish) };
    const tag = document.getElementById('sbjs');
    if(window.__sbFailed) fallback();
    else if(tag){ tag.addEventListener('load', ()=>{ window.supabase ? finish() : fallback() }); tag.addEventListener('error', fallback) }
    else loadScript(SUPABASE_JS[0]).then(()=>window.supabase ? finish() : fallback(), fallback);
    setTimeout(()=>{ if(!done){ window.supabase ? finish() : fallback() } }, 12000);
    setTimeout(finish, 25000);
  });
}
let h2cLoading = null;
function ensureHtml2canvas(){
  if(typeof window.html2canvas==='function') return Promise.resolve(true);
  if(!h2cLoading){
    h2cLoading = loadScript('https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js')
      .catch(()=>loadScript('https://cdn.jsdelivr.net/npm/html2canvas@1.4.1/dist/html2canvas.min.js'))
      .then(()=>typeof window.html2canvas==='function', ()=>false)
      .then(ok=>{ if(!ok) h2cLoading = null; return ok });
  }
  return h2cLoading;
}

/* ---- Instant start from the last saved copy ---- */
const SNAP_KEY = 'mec_snap_v1';
function stripInline(v){ return isDataImg(v) ? null : v }
function makeSnapshot(){
  const players = STORE.players.map(p=>({...p, photo:stripInline(p.photo), photoSrc:stripInline(p.photoSrc)}));
  const tournaments = STORE.tournaments.map(t=>({...t, logo:stripInline(t.logo), logoSrc:stripInline(t.logoSrc)}));
  const settings = {...STORE.settings, logo:stripInline(STORE.settings.logo), logoSrc:stripInline(STORE.settings.logoSrc)};
  const pic = o => o && o.image ? {...o, image:stripInline(o.image)} : (o||{});
  return {v:1, at:Date.now(), players, tournaments, hof:STORE.hof, settings, cover:pic(STORE.cover), slides:{items:(STORE.slides?.items||[]).filter(x=>x && !isDataImg(x.image))}, sidecard:pic(STORE.sidecard), hofcover:pic(STORE.hofcover)};
}
let snapTimer = null;
function saveSnapshotSoon(){
  if(!STORE.live) return;
  clearTimeout(snapTimer);
  snapTimer = setTimeout(()=>{
    try{ const s = JSON.stringify(makeSnapshot()); if(s.length < 3.5e6) localStorage.setItem(SNAP_KEY, s); else localStorage.removeItem(SNAP_KEY) }catch{}
  }, 900);
}
function readSnapshot(){
  try{
    const s = JSON.parse(localStorage.getItem(SNAP_KEY) || 'null');
    if(!s || s.v!==1 || !Array.isArray(s.players) || !Array.isArray(s.tournaments)) return null;
    return s;
  }catch{ return null }
}
function applySnapshot(s){
  STORE.players = s.players; STORE.tournaments = s.tournaments;
  STORE.hof = Array.isArray(s.hof) ? s.hof : [];
  STORE.settings = s.settings || {}; STORE.cover = s.cover || {}; STORE.slides = s.slides || {}; STORE.sidecard = s.sidecard || {}; STORE.hofcover = s.hofcover || {};
  STORE.loaded.players = true; STORE.loaded.tournaments = true;
  STORE.fromSnapshot = true;
}
/* Organiser role remembered for this signed-in email, so organiser tools appear quickly. Saving still requires the server to agree. */
const ROLE_KEY = 'mec_role_hint';
function storedSessionEmail(){
  try{ const s = JSON.parse(localStorage.getItem('sb-pdgkxbkxpzinlbyedvco-auth-token') || 'null'); return (s && (s.user?.email || s.currentSession?.user?.email)) || null }catch{ return null }
}
function readRoleHint(){
  try{ const h = JSON.parse(localStorage.getItem(ROLE_KEY) || 'null'); const email = storedSessionEmail(); return h && email && h.email===email ? h.role : null }catch{ return null }
}
function saveRoleHint(){
  try{ if(AUTH.user && AUTH.role) localStorage.setItem(ROLE_KEY, JSON.stringify({email:AUTH.user.email, role:AUTH.role})); else localStorage.removeItem(ROLE_KEY) }catch{}
}
/* Live data has arrived for everything organisers can change. */
function markLive(key){
  STORE.liveLoaded = STORE.liveLoaded || {};
  STORE.liveLoaded[key] = true;
  const L = STORE.liveLoaded;
  if(!STORE.live && L.players && L.tournaments && L.halloffame && L.settings){
    STORE.live = true; STORE.fromSnapshot = false;
    if(liveResolve) liveResolve();
    scheduleRender(); saveSnapshotSoon(); scheduleOffload(1500);
  }
}

/* ---- Pictures: move inline images to Supabase Storage ---- */
async function sha256hex(bytes){
  const buf = await crypto.subtle.digest('SHA-256', bytes);
  return [...new Uint8Array(buf)].slice(0, 12).map(b=>b.toString(16).padStart(2,'0')).join('');
}
async function uploadDataUrl(dataUrl, folder){
  const m = /^data:(image\/(?:jpeg|png|webp));base64,([A-Za-z0-9+/=]+)$/.exec(dataUrl);
  if(!m) throw new Error('unsupported image');
  const bin = atob(m[2]); const bytes = new Uint8Array(bin.length);
  for(let i=0;i<bin.length;i++) bytes[i] = bin.charCodeAt(i);
  const ext = m[1]==='image/png' ? 'png' : m[1]==='image/webp' ? 'webp' : 'jpg';
  const path = `${folder}/${await sha256hex(bytes)}.${ext}`;
  const {error} = await AUTH.sb.storage.from('media').upload(path, new Blob([bytes], {type:m[1]}), {contentType:m[1], cacheControl:'31536000', upsert:false});
  if(error && !/exist|duplicate|409/i.test(`${error.message||''} ${error.error||''} ${error.statusCode||''}`)) throw error;
  return MEDIA_PREFIX + path;
}
let offloadTimer = null, offloadRunning = false, offloadFails = 0;
function scheduleOffload(delay=2500){
  if(!isAdmin() || offloadFails > 3) return;
  clearTimeout(offloadTimer); offloadTimer = setTimeout(offloadImages, delay);
}
async function offloadImages(){
  if(offloadRunning || !isAdmin() || !AUTH.sb || navigator.onLine===false) return;
  offloadRunning = true;
  try{
    for(const [key, fields, folder] of [['players',['photo','photoSrc'],'players'], ['tournaments',['logo','logoSrc'],'logos']]){
      for(const item of [...STORE[key]]){
        for(const f of fields){
          const v = item[f]; if(!isDataImg(v)) continue;
          const url = await uploadDataUrl(v, folder);
          if(STORE[key].some(x=>x.id===item.id && x[f]===v)){ DB.sys = true; try{ DB.set(key, STORE[key].map(x=> x.id===item.id && x[f]===v ? {...x, [f]:url} : x)) } finally { DB.sys = false } }
        }
      }
    }
    for(const f of ['logo','logoSrc']){
      const v = STORE.settings && STORE.settings[f];
      if(isDataImg(v)){ const url = await uploadDataUrl(v, 'brand'); if(STORE.settings[f]===v) saveSettings({[f]:url}) }
    }
    // friendly team logos
    for(const t of [...STORE.tournaments]){
      for(const [i, tm] of (t.friendly?.teams || []).entries()){
        for(const f of ['logo','logoSrc']){
          const v = tm[f]; if(!isDataImg(v)) continue;
          const url = await uploadDataUrl(v, 'logos');
          const cur = STORE.tournaments.find(x=>x.id===t.id);
          if(cur?.friendly?.teams?.[i]?.[f]===v){ DB.sys = true; try{ DB.set('tournaments', STORE.tournaments.map(x=> x.id!==t.id ? x : {...x, friendly:{...x.friendly, teams:x.friendly.teams.map((y,k)=> k===i ? {...y, [f]:url} : y)}})) } finally { DB.sys = false } }
        }
      }
    }
    const pi = STORE.settings && STORE.settings.prizeIcons;
    if(pi && Object.values(pi).some(isDataImg)){
      const next = {...pi};
      for(const k of Object.keys(next)) if(isDataImg(next[k])) next[k] = await uploadDataUrl(next[k], 'brand');
      if(STORE.settings.prizeIcons===pi) saveSettings({prizeIcons: next});
    }
    for(const x of [...(STORE.slides?.items||[])]){
      if(!isDataImg(x.image)) continue;
      const url = await uploadDataUrl(x.image, 'brand');
      const cur = STORE.slides?.items || [];
      if(cur.some(y=>y.id===x.id && y.image===x.image)) saveSlides(cur.map(y=> y.id===x.id && y.image===x.image ? {...y, image:url} : y));
    }
    for(const k of ['cover','sidecard','hofcover']){
      const v = STORE[k] && STORE[k].image;
      if(isDataImg(v)){ const url = await uploadDataUrl(v, 'brand'); if(STORE[k].image===v) savePicDoc(k, url) }
    }
    offloadFails = 0;
    await syncAppIcons();
  }catch(e){ offloadFails++; console.warn('Picture upload paused', e); if(offloadFails<=3) scheduleOffload(15000*offloadFails) }
  finally{ offloadRunning = false }
}

/* ---- Skeleton while the very first data loads ---- */
function renderSkeleton(){
  setHeader('Welcome', 'Dashboard');
  const tile = '<div class="sk-tile"><i class="sk sk-line w40"></i><i class="sk sk-line w60 tall"></i></div>';
  document.getElementById('main').innerHTML = `
    <div class="skeleton" aria-busy="true" aria-label="Loading">
      <div class="sk sk-hero"></div>
      <div class="sk-row">${tile.repeat(4)}</div>
      <div class="sk-row two"><div class="sk-card">${'<i class="sk sk-line"></i>'.repeat(5)}</div><div class="sk-card">${'<i class="sk sk-line"></i>'.repeat(5)}</div></div>
    </div>`;
}

/* ---- Service worker updates ---- */
function watchForUpdates(reg){
  if(!reg) return;
  const hadController = !!navigator.serviceWorker.controller;
  let shown = false;
  /* A new version is applied automatically, never with a button: right away while the app is still
     opening, otherwise when it next goes to the background (it then reopens on the same page and tab). */
  const showBar = ()=>{
    if(shown) return; shown = true;
    const busy = ()=> document.getElementById('modal')?.classList.contains('show') || /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName || '');
    const reloadHere = ()=>{
      try{
        sessionStorage.removeItem('mg-splash-fast'); sessionStorage.setItem('mg-nosplash','1');
        const s = typeof navState==='function' ? navState() : {};
        sessionStorage.setItem('mg-resume', JSON.stringify(s));
        const hash = s.view==='tournament-detail' && s.tid ? '#t='+s.tid : (s.view && s.view!=='dashboard' ? '#'+s.view : '');
        history.replaceState(null, '', location.pathname + hash);
      }catch{}
      location.reload();
    };
    // Never reload in the middle of someone using the app: only while it is still opening (first few
    // seconds), or quietly when it goes to the background, so it's fresh next time it's opened.
    const starting = performance.now() < 8000;
    if(document.visibilityState==='hidden' || (starting && !busy())){ reloadHere(); return }
    document.addEventListener('visibilitychange', ()=>{ if(document.visibilityState==='hidden') reloadHere() });
  };
  navigator.serviceWorker.addEventListener('controllerchange', ()=>{
    if(!hadController || shown) return;
    // Only offer a reload when the new worker serves a different version from the one running here.
    const paths = [...document.querySelectorAll('script[src*="/assets/app."], link[rel="stylesheet"][href*="/assets/app."]')].map(el=>new URL(el.src || el.href, location.href).pathname);
    let answered = false;
    const onMsg = e=>{
      if(!e.data || e.data.type!=='version') return;
      answered = true; navigator.serviceWorker.removeEventListener('message', onMsg);
      const assets = e.data.assets || [];
      if(!paths.length || paths.some(x=>!assets.includes(x))) showBar();
    };
    navigator.serviceWorker.addEventListener('message', onMsg);
    try{ navigator.serviceWorker.controller.postMessage({type:'version'}) }catch{ showBar() }
    setTimeout(()=>{ if(!answered){ navigator.serviceWorker.removeEventListener('message', onMsg); showBar() } }, 4000);
  });
  const check = ()=>{ try{ reg.update() }catch{} };
  document.addEventListener('visibilitychange', ()=>{ if(document.visibilityState==='visible') check() });
  setInterval(check, 60*60*1000);
}

/* Writes wait until live data has arrived (see markLive). */
let liveResolve = null;
const LIVE_READY = new Promise(r=>{ liveResolve = r });

/* PDF library, loaded only when someone exports a PDF. */
let pdfLoading = null;
function ensureJsPDF(){
  if(window.jspdf && window.jspdf.jsPDF) return Promise.resolve(true);
  if(!pdfLoading){
    pdfLoading = loadScript('https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js')
      .catch(()=>loadScript('https://cdn.jsdelivr.net/npm/jspdf@2.5.1/dist/jspdf.umd.min.js'))
      .then(()=>!!(window.jspdf && window.jspdf.jsPDF), ()=>false)
      .then(ok=>{ if(!ok) pdfLoading = null; return ok });
  }
  return pdfLoading;
}

/* ---- Home-screen icon follows the community logo ----
   Icons are drawn from the logo (on the navy brand colour), stored in Supabase Storage,
   and served to phones through the app-icon function named in the manifest. */
function loadImage(src){
  return new Promise((resolve, reject)=>{
    const img = new Image();
    if(/^https?:/.test(src)) img.crossOrigin = 'anonymous';
    img.onload = ()=>resolve(img); img.onerror = ()=>reject(new Error('image'));
    img.src = src;
  });
}
let iconsRunning = false;
const ICONS_VERSION = 4;
async function syncAppIcons(){
  const st = STORE.settings || {}, logo = st.logo;
  if(iconsRunning || !isAdmin() || !AUTH.sb) return;
  if(!logo){ if(st.appIcons) saveSettings({appIcons:null}); return }
  if(!isMediaUrl(logo) || (st.appIcons && st.appIcons.from===logo && st.appIcons.v===ICONS_VERSION)) return;
  iconsRunning = true;
  try{
    // Redraw from the original picture and saved crop for sharp large icons; fall back to the logo itself.
    let art;
    try{
      if(!st.logoSrc || !st.logoCrop) throw new Error('no source');
      const img = await loadImage(st.logoSrc);
      art = document.createElement('canvas'); art.width = art.height = 1024;
      paintCrop({img, opts:LOGO_OPTS, zoom:st.logoCrop.zoom||1, x:st.logoCrop.x||0, y:st.logoCrop.y||0, ready:true}, art.getContext('2d'), 1024, 1024, null);
    }catch{ art = await loadImage(logo) }
    const draw = (size, scale)=>{
      const c = document.createElement('canvas'); c.width = c.height = size;
      const g = c.getContext('2d'); g.fillStyle = '#0B1B3F'; g.fillRect(0, 0, size, size);
      g.imageSmoothingQuality = 'high';
      if(scale>=1){ g.drawImage(art, 0, 0, size, size); return c.toDataURL('image/png') }
      // Android shapes crop the edges: blurred logo colours behind, the logo smaller on top with soft edges.
      g.filter = 'blur(24px)'; g.drawImage(art, -size*0.15, -size*0.15, size*1.3, size*1.3); g.filter = 'none';
      const sz = Math.round(size*scale), t = document.createElement('canvas'); t.width = t.height = sz;
      const tg = t.getContext('2d'); tg.drawImage(art, 0, 0, sz, sz);
      const fade = tg.createRadialGradient(sz/2, sz/2, sz*0.36, sz/2, sz/2, sz*0.5);
      fade.addColorStop(0, 'rgba(0,0,0,1)'); fade.addColorStop(1, 'rgba(0,0,0,0)');
      tg.globalCompositeOperation = 'destination-in'; tg.fillStyle = fade; tg.fillRect(0, 0, sz, sz);
      g.drawImage(t, (size-sz)/2, (size-sz)/2);
      return c.toDataURL('image/png');
    };
    const icons = {from:logo, v:ICONS_VERSION};
    for(const [key, size, scale] of [['192',192,1], ['512',512,1], ['mask',512,0.8], ['180',180,1], ['32',32,1]]){
      icons[key] = await uploadDataUrl(draw(size, scale), 'app');
    }
    if((STORE.settings||{}).logo===logo) saveSettings({appIcons:icons});
  }catch(e){ console.warn('Home-screen icon not updated', e) }
  finally{ iconsRunning = false }
}

/* ---- Pull to refresh (the app installed on a phone has no browser refresh) ----
   Pull down from the top of the page: the latest data is fetched and the app checks for a new version. */
(function(){
  const standalone = matchMedia('(display-mode: standalone)').matches || navigator.standalone;
  if(!standalone || !('ontouchstart' in window)) return;
  let y0 = null, dy = 0, busy = false, el = null;
  const ind = ()=>{ if(!el){ el = document.createElement('div'); el.className = 'ptr'; el.setAttribute('aria-hidden','true'); el.innerHTML = (typeof ic==='function' ? ic('refresh-cw',20) : '') + '<span></span>'; document.body.appendChild(el) } return el };
  const blocked = t => document.getElementById('modal')?.classList.contains('show') || document.documentElement.classList.contains('menu-open') || t.closest('.sidebar, .notif-panel, .h2h-drop, .search-drop, input, textarea, select, [data-keep-x], .dt-row, .tabs, .lbx-wrap');
  addEventListener('touchstart', e=>{ if(busy || window.scrollY>0 || e.touches.length!==1 || blocked(e.target)){ y0 = null; return } y0 = e.touches[0].clientY; dy = 0 }, {passive:true});
  addEventListener('touchmove', e=>{
    if(y0===null) return;
    dy = Math.max(0, e.touches[0].clientY - y0);
    if(window.scrollY>0){ y0 = null; dy = 0; return }
    const p = Math.min(1, dy/90), i = ind();
    i.style.transform = `translate(-50%, ${Math.min(dy*0.6, 70) - 50}px) rotate(${p*270}deg)`;
    i.style.opacity = String(p);
    i.classList.toggle('ready', dy>90);
  }, {passive:true});
  addEventListener('touchend', async ()=>{
    if(y0===null) return; y0 = null;
    const i = ind();
    if(dy<=90){ i.style.opacity = '0'; i.style.transform = 'translate(-50%,-50px)'; return }
    busy = true; i.classList.add('spin'); i.style.transform = 'translate(-50%, 18px)';
    try{
      await Promise.race([Promise.resolve(window.__reloadData && window.__reloadData()), new Promise(r=>setTimeout(r, 8000))]);
      try{ (await navigator.serviceWorker?.getRegistration())?.update() }catch{}
      if(typeof toast==='function') toast('Up to date');
    }finally{ busy = false; i.classList.remove('spin','ready'); i.style.opacity = '0'; i.style.transform = 'translate(-50%,-50px)' }
  });
})();


/* =========================
   UPDATES FEED (in-app) + ADD TO HOME SCREEN
   Push notifications reach closed apps (see sbdb.js). While the app is open,
   updates are also detected from live data and kept in a per-device feed.
   ========================= */
const APP_LINK = location.origin;
const NOTIF = {
  feed: LS.get('notif_feed', []) || [],
  lastRead: LS.get('notif_read', 0) || 0,
  popups: LS.get('notif_popups', true) !== false,
  seeded: false, timer: null, open: false
};
function nsave(k, v){ try{ localStorage.setItem('mec_'+k, JSON.stringify(v)) }catch{} }

function scoreLine(a, b){ return `${a}–${b}` }
/* The player this device belongs to ("This is me"): only their own match results are announced to them. */
const meId = () => { const id = LS.get('me', null); return id && STORE.players.some(p=>p.id===id) ? id : null };
function setMe(pid){
  LS.set('me', pid || null);
  // Results already in the data count as seen, so picking yourself doesn't flood the feed with old matches.
  try{ const seen = new Set(LS.get('notif_seen', []) || []); deriveEvents().forEach(e=>seen.add(e.key)); nsave('notif_seen', [...seen]) }catch{}
  if(PUSH.sub && AUTH.sb) AUTH.sb.rpc('push_set_player', {p_endpoint:PUSH.sub.endpoint, p_player:pid || null}).then(()=>{}, ()=>{});
  toast(pid ? `Done. You'll get ${playerName(pid)}'s match results.` : 'Match results turned off on this device');
  if(NOTIF.open) renderNotifPanel();
}
function removeUpdate(key){
  NOTIF.feed = NOTIF.feed.filter(e=>e.key!==key); nsave('notif_feed', NOTIF.feed);
  renderBell(); if(NOTIF.open) renderNotifPanel();
}
function clearUpdates(){
  NOTIF.feed = []; nsave('notif_feed', []);
  renderBell(); if(NOTIF.open) renderNotifPanel(); toast('Updates cleared');
}
function deriveEvents(){
  const ev = [];
  const name = id => playerName(id);
  STORE.tournaments.forEach(t=>{
    if(t.status==='draft') return;
    const tn = t.name || 'Tournament';
    ev.push({key:'tn:'+t.id, kind:'new', title:`New tournament: ${tn}`, sub: t.status==='open' ? 'Registration is open' : 'Added to tournaments', tid:t.id});
    if(t.startedAt || t.groupsDrawn) ev.push({key:'ts:'+t.id, kind:'start', title:`${tn} has started`, sub: t.groupsDrawn && t.format!=='single_elimination' ? 'Groups and fixtures are out' : 'The bracket is out', tid:t.id});
    if(t.format==='group_knockout' && t.knockoutDrawn) ev.push({key:'kd:'+t.id, kind:'draw', title:`${tn}: knockout draw is out`, sub:'See who plays who in the bracket', tid:t.id});
    // Group-stage results are not announced one by one; each group is announced once all its fixtures have scores.
    const quietGroups = t.format==='group_knockout';
    if(quietGroups) (t.groupData||[]).forEach(g=>{
      const fx = (t.fixtures||[]).filter(f=>f.group===g.name);
      if(!fx.length || !fx.every(f=>hasScore(f.score1) && hasScore(f.score2))) return;
      const top = computeStandings(t, g).slice(0, Math.max(1, t.qualifyPerGroup||1)).map(r=>name(r.playerId));
      ev.push({key:`gc:${t.id}:${g.name}`, kind:'result', title:`${tn}: Group ${g.name} is complete`, sub: top.length ? `Through to the knockouts: ${top.join(', ')}` : 'See the final group standings', tid:t.id});
    });
    // A match result goes only to the two players in it (the device's "This is me" player).
    const me = meId();
    if(me) (t.fixtures||[]).forEach(f=>{
      if(f.team1!==me && f.team2!==me) return;
      if(!hasScore(f.score1) || !hasScore(f.score2)) return;
      const mine = f.team1===me ? f.score1 : f.score2, theirs = f.team1===me ? f.score2 : f.score1;
      const out = f.autoDraw ? 'Not played by the deadline · 0 pts' : mine>theirs ? 'You won' : mine<theirs ? 'You lost' : 'Draw';
      ev.push({key:`fx:${t.id}:${f.id}:${f.score1}-${f.score2}`, kind:'result', title:`Your result: ${name(f.team1)} ${scoreLine(f.score1,f.score2)} ${name(f.team2)}`, sub:`${tn}${f.group?' · Group '+f.group:''} · ${out}`, tid:t.id});
    });
    if(me) (t.knockoutBracket||[]).forEach(round=>round.forEach(m=>{
      if(m.isBye || !m.winner || !m.team1 || !m.team2) return;
      if(m.team1!==me && m.team2!==me) return;
      const loser = m.winner===m.team1 ? m.team2 : m.team1;
      let sc = '';
      try{ const r = koResult(t, m); if(r && r.total){ const w = m.winner===m.team1 ? 0 : 1; sc = ' ' + scoreLine(r.total[w], r.total[1-w]) + (r.byPens ? ' (pens)' : '') } }catch{}
      ev.push({key:`ko:${t.id}:${m.id}:${m.winner}`, kind:'result', title:`Your result: ${name(m.winner)} beat ${name(loser)}${sc}`, sub:`${tn} · ${m.round || 'Knockout'} · ${m.winner===me ? 'You go through' : 'You are out'}`, tid:t.id});
    }));
    if(t.status==='completed' && t.champion) ev.push({key:'tc:'+t.id, kind:'champion', title:`${name(t.champion)} won ${tn}!`, sub: t.runnerUp ? `Runner-up: ${name(t.runnerUp)}` : 'Tournament complete', tid:t.id});
  });
  // Deadline reminders: shown once, during the last 2 hours before a deadline with matches still to play.
  const now = Date.now(), soon = d => { const ms = new Date(d).getTime(); return ms > now && ms - now <= 2*3600e3 };
  const hhmm = d => new Date(d).toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit'});
  STORE.tournaments.forEach(t=>{
    if(t.status!=='active') return;
    const tn = t.name || 'Tournament', league = t.format==='league';
    if(t.format!=='single_elimination' && t.groupDeadline && !t.deadlineProcessed && soon(t.groupDeadline)){
      const left = (t.fixtures||[]).filter(f=>(league || f.group) && !(hasScore(f.score1) && hasScore(f.score2))).length;
      if(left) ev.push({key:`dl:g:${t.id}:${t.groupDeadline}`, kind:'reminder', title:`2 hours left: ${tn}`, sub:`${league?'League':'Group stage'} deadline ${hhmm(t.groupDeadline)} · ${left} match${left>1?'es':''} to play`, tid:t.id});
    }
    Object.entries(t.rules?.roundDeadlines||{}).forEach(([round, d])=>{
      if(!d || !soon(d)) return;
      const ms = ((t.knockoutBracket||[]).find(r=>r?.[0]?.round===round)||[]).filter(m=>!m.isBye && m.team1 && m.team2 && !m.winner).length;
      if(ms) ev.push({key:`dl:k:${t.id}:${round}:${d}`, kind:'reminder', title:`2 hours left: ${tn} · ${round}`, sub:`Round deadline ${hhmm(d)} · ${ms} match${ms>1?'es':''} to play`, tid:t.id});
    });
  });
  return ev;
}

function checkUpdates(){
  if(!(STORE.loaded && STORE.loaded.players && STORE.loaded.tournaments)) return;
  // Updates about tournaments that were deleted (e.g. test tournaments) disappear from the feed.
  const ids = new Set(STORE.tournaments.map(t=>t.id));
  const kept = NOTIF.feed.filter(e=>!e.tid || ids.has(e.tid));
  if(kept.length !== NOTIF.feed.length){ NOTIF.feed = kept; nsave('notif_feed', kept); renderBell(); if(NOTIF.open) renderNotifPanel() }
  let events; try{ events = deriveEvents() }catch(e){ console.error(e); return }
  const keys = events.map(e=>e.key);
  const seen = LS.get('notif_seen', null);
  if(!seen){ nsave('notif_seen', keys); NOTIF.seeded = true; renderBell(); return }
  const seenSet = new Set(seen);
  // First run with group-complete notices: groups finished earlier count as already seen.
  if(!LS.get('notif_gc_v1', false)){ keys.filter(k=>k.startsWith('gc:')).forEach(k=>seenSet.add(k)); nsave('notif_gc_v1', true) }
  const fresh = events.filter(e=>!seenSet.has(e.key));
  nsave('notif_seen', keys);
  NOTIF.seeded = true;
  if(!fresh.length){ renderBell(); return }
  const now = Date.now();
  const mine = now - (STORE.lastLocalWrite||0) < 5000;
  fresh.forEach((e,i)=>{ e.at = now + i; e.mine = mine });
  NOTIF.feed = [...fresh.reverse(), ...NOTIF.feed].slice(0, 60);
  nsave('notif_feed', NOTIF.feed);
  if(mine){ NOTIF.lastRead = Math.max(NOTIF.lastRead, now + fresh.length); nsave('notif_read', NOTIF.lastRead) }
  else if(NOTIF.popups) showAlert(fresh);
  renderBell();
  if(!mine) ringBell();
  if(NOTIF.open) renderNotifPanel();
}
function scheduleUpdateCheck(){ clearTimeout(NOTIF.timer); NOTIF.timer = setTimeout(checkUpdates, 350) }

const KIND_ICON = {
  result:ic('circle-dot',18),
  champion:ic('trophy',18),
  hof:ic('award',18),
  reminder:ic('alarm-clock',18),
  new:ic('plus',18),
  start:ic('circle-play',18),
  draw:ic('layers',18)
};
const BELL_SVG = ic('bell',20);

const isUnread = e => !e.read && e.at > NOTIF.lastRead;
function unreadCount(){ return NOTIF.feed.filter(isUnread).length }
function renderBell(){
  document.querySelectorAll('[data-bell]').forEach(btn=>{
    const n = unreadCount();
    const html = BELL_SVG + (n ? `<span class="bell-badge">${n>9?'9+':n}</span>` : '');
    if(btn._html!==html){ btn.innerHTML = html; btn._html = html }
    btn.setAttribute('aria-label', n ? `Updates, ${n} unread` : 'Updates');
    btn.setAttribute('aria-expanded', NOTIF.open ? 'true' : 'false');
  });
}
function timeAgo(ms){
  const s = Math.max(0, (Date.now()-ms)/1000);
  if(s<60) return 'Just now';
  if(s<3600) return Math.floor(s/60)+' min ago';
  if(s<86400) return Math.floor(s/3600)+' h ago';
  if(s<86400*7) return Math.floor(s/86400)+' d ago';
  return fmtDate(ms);
}
function notifItem(e){
  const unread = isUnread(e);
  return `<div class="notif-row ${unread?'unread':''}">
    <button type="button" class="notif-item ${unread?'unread':''}" onclick="openUpdate('${esc(e.key)}')">
      <span class="notif-ic k-${e.kind}">${KIND_ICON[e.kind]||KIND_ICON.result}</span>
      <span class="notif-txt"><b>${esc(e.title)}</b><span>${esc(e.sub||'')}</span></span>
      <span class="notif-time">${timeAgo(e.at)}</span>
    </button>
    <button type="button" class="notif-del" onclick="removeUpdate('${esc(e.key)}')" aria-label="Remove this update" title="Remove">${ICON_X}</button>
  </div>`;
}
function renderNotifPanel(){
  let p = document.getElementById('notifPanel');
  if(!p){ p = document.createElement('div'); p.id = 'notifPanel'; p.className = 'notif-panel'; p.setAttribute('role','dialog'); p.setAttribute('aria-label','Updates'); document.body.appendChild(p) }
  const n = unreadCount();
  p.innerHTML = `
    <div class="notif-head">
      <div><b>Updates</b><span>${n ? n+' new' : 'You’re all caught up'}</span></div>
      <div class="flex gap-8">
        ${n ? `<button type="button" class="btn btn-ghost btn-sm" onclick="markAllRead()">Mark all read</button>` : ''}
        ${NOTIF.feed.length ? `<button type="button" class="btn btn-ghost btn-sm notif-clear" onclick="clearUpdates()">${ic('trash-2',15)} Clear all</button>` : ''}
        <button type="button" class="btn btn-ghost btn-icon" onclick="toggleNotifPanel(false)" aria-label="Close updates">${ICON_X}</button>
      </div>
    </div>
    <div class="notif-list">
      ${NOTIF.feed.length ? NOTIF.feed.map(notifItem).join('') : `<div class="notif-empty">${BELL_SVG}<b>No updates yet</b><span>New tournaments, results, champions and deadline reminders will show up here.</span></div>`}
    </div>
    <div class="notif-foot">
      ${pushControlHTML()}
      <label class="me-row"><span><b>My match results</b><span>Pick yourself to get a notification when your own match score is entered</span></span>
        <select class="form-select me-pick" onchange="setMe(this.value)" aria-label="This is me">
          <option value="">Not set</option>
          ${[...STORE.players].sort((a,b)=>a.name.localeCompare(b.name)).map(p=>`<option value="${esc(p.id)}" ${meId()===p.id?'selected':''}>${esc(p.name)}</option>`).join('')}
        </select></label>
      <label class="switch-row"><span><b>Pop-up alerts</b><span>Show a card when something new happens while the app is open</span></span>
        <input type="checkbox" class="switch" ${NOTIF.popups?'checked':''} onchange="setPopups(this.checked)"></label>
      ${isStandalone() ? '' : `<button type="button" class="btn btn-secondary btn-block" onclick="toggleNotifPanel(false);installApp()">${INSTALL_SVG} Add to home screen</button>`}
    </div>`;
}
function toggleNotifPanel(force){
  NOTIF.open = typeof force==='boolean' ? force : !NOTIF.open;
  if(NOTIF.open){ renderNotifPanel(); document.getElementById('notifPanel').classList.add('show'); document.getElementById('notifScrim')?.classList.add('show') }
  else { document.getElementById('notifPanel')?.classList.remove('show'); document.getElementById('notifScrim')?.classList.remove('show') }
  renderBell();
}
function markAllRead(){
  NOTIF.lastRead = Math.max(Date.now(), ...NOTIF.feed.map(e=>e.at)); nsave('notif_read', NOTIF.lastRead);
  renderBell(); if(NOTIF.open) renderNotifPanel();
}
function setPopups(on){ NOTIF.popups = on; nsave('notif_popups', on); toast(on ? 'Pop-up alerts on' : 'Pop-up alerts off') }
function openUpdate(key){
  const e = NOTIF.feed.find(x=>x.key===key); if(!e) return;
  e.read = true; nsave('notif_feed', NOTIF.feed); renderBell();
  toggleNotifPanel(false); dismissAlert();
  if(e.tid && STORE.tournaments.some(t=>t.id===e.tid)) navigate('tournament-detail', e.tid);
  else if(e.view) navigate(e.view);
}

function showAlert(list){
  dismissAlert();
  const a = document.createElement('div');
  a.className = 'live-alert'; a.id = 'liveAlert'; a.setAttribute('role','status'); a.setAttribute('aria-live','polite');
  const top = list.slice(-1)[0], more = list.length - 1;
  a.innerHTML = `
    <span class="notif-ic k-${top.kind}">${KIND_ICON[top.kind]||KIND_ICON.result}</span>
    <span class="notif-txt"><span class="live-alert-tag">${more ? list.length+' new updates' : 'New update'}</span><b>${esc(top.title)}</b><span>${esc(top.sub||'')}${more ? ` · and ${more} more` : ''}</span></span>
    <span class="live-alert-actions">
      <button type="button" class="btn btn-primary btn-sm" onclick="${more ? 'dismissAlert();toggleNotifPanel(true)' : `openUpdate('${esc(top.key)}')`}">${more ? 'See all' : 'View'}</button>
      <button type="button" class="live-alert-x" onclick="dismissAlert()" aria-label="Dismiss">&times;</button>
    </span>`;
  document.body.appendChild(a);
  NOTIF.alertTimer = setTimeout(dismissAlert, 9000);
}
function dismissAlert(){ clearTimeout(NOTIF.alertTimer); document.getElementById('liveAlert')?.remove() }

/* ---- Add to home screen ---- */
const INSTALL_SVG = ic('download',16);
function detectDevice(){
  const ua = navigator.userAgent || '';
  if(/iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1)) return 'ios';
  if(/Android/.test(ua)) return 'android';
  return 'desktop';
}
const INSTALL_STEPS = {
  ios: {label:'iPhone / iPad', steps:[
    'Open this site in <b>Safari</b> (if you opened the link inside Instagram, Facebook or WhatsApp, tap <b>⋯</b> and choose <b>Open in Safari</b> first).',
    'Tap the <b>Share</b> button (the square with an arrow pointing up).',
    'Scroll down and tap <b>Add to Home Screen</b>, then <b>Add</b>.',
    'Open the app from your home screen, tap the <b>bell</b> and press <b>Turn on</b> to get notifications (iOS 16.4 or newer).']},
  android: {label:'Android', steps:[
    'Open this site in <b>Chrome</b>.',
    'Tap the <b>⋮</b> menu at the top right.',
    'Tap <b>Install app</b> (on some phones it says <b>Add to Home screen</b>), then <b>Install</b>.',
    'Open the app, tap the <b>bell</b> and press <b>Turn on</b> to get notifications.']},
  desktop: {label:'Computer', steps:[
    'Open this site in <b>Chrome</b> or <b>Edge</b>.',
    'Click the <b>install</b> icon at the right end of the address bar (a screen with a down arrow), then <b>Install</b>.',
    'Open the app, click the <b>bell</b> and press <b>Turn on</b> to get notifications.']}
};
let installTab = null;
function openInstallModal(tab){
  installTab = tab || installTab || detectDevice();
  const cur = INSTALL_STEPS[installTab];
  openModal(`
    <div class="modal-head"><div class="modal-title">Install the app</div><button type="button" class="btn btn-ghost btn-icon" onclick="closeModal()" aria-label="Close">${ICON_X}</button></div>
    <div class="modal-body" style="display:flex;flex-direction:column;gap:16px">
      <div class="seg-tabs" role="tablist">${Object.entries(INSTALL_STEPS).map(([k,v])=>`<button type="button" role="tab" aria-selected="${k===installTab}" class="${k===installTab?'on':''}" onclick="openInstallModal('${k}')">${v.label}</button>`).join('')}</div>
      <ol class="install-steps">${cur.steps.map(s=>`<li><span>${s}</span></li>`).join('')}</ol>
      <div class="link-box">
        <input class="form-input" id="appLink" readonly value="${APP_LINK}" aria-label="App link" onclick="this.select()">
        <button type="button" class="btn btn-primary" onclick="copyAppLink()">Copy link</button>
      </div>
      <div class="config-helper">Share this link with the community so everyone can install the app and get notifications.</div>
    </div>
    <div class="modal-foot"><button type="button" class="btn btn-primary" onclick="closeModal()">Done</button></div>`);
}
async function copyAppLink(){
  const inp = document.getElementById('appLink');
  try{ await navigator.clipboard.writeText(APP_LINK); toast('Link copied') }
  catch{ try{ inp.select(); document.execCommand('copy') ? toast('Link copied') : toast('Select the link and copy it', true) }catch{ toast('Select the link and copy it', true) } }
}
function installBannerHTML(){
  if(LS.get('install_hide', false) || isStandalone()) return '';
  return `<div class="install-banner" id="installBanner">
    <span class="install-ic">${INSTALL_SVG}</span>
    <span class="notif-txt"><b>Install the ${esc(niceName(commName()))} app</b><span>Open it in one tap from your home screen and get notified about results, draws and champions.</span></span>
    <span class="install-actions"><button type="button" class="btn btn-primary btn-sm" onclick="installApp()">${deferredInstall ? 'Install' : 'Show me how'}</button><button type="button" class="btn btn-ghost btn-sm" onclick="hideInstallBanner()">Not now</button></span>
  </div>`;
}
function hideInstallBanner(){ nsave('install_hide', true); document.getElementById('installBanner')?.remove() }

document.addEventListener('keydown', e=>{ if(e.key==='Escape' && NOTIF.open) toggleNotifPanel(false) });
setInterval(()=>{ checkUpdates(); if(NOTIF.open) renderNotifPanel() }, 60000);

/* =========================
   MOTION
   Entrance animations play only when a page or tab opens (not on live data
   refreshes), and never while an image export is being captured.
   ========================= */
function reduceMotion(){ try{ return window.matchMedia('(prefers-reduced-motion: reduce)').matches }catch{ return false } }
let enterTimer = null;
/* dir: 'fwd' (into a detail page), 'back', or 'swap' (between main sections). */
function playEnter(dir='swap'){
  const m = document.getElementById('main'); if(!m || document.documentElement.classList.contains('exporting')) return;
  m.classList.remove('enter','fwd','back','swap');
  [...m.children].forEach((c,i)=>c.style.setProperty('--d', Math.min(i, 6)));
  void m.offsetWidth; m.classList.add('enter', dir);
  ['crumb','pageTitle'].forEach(id=>{ const el = document.getElementById(id); if(!el) return; el.classList.remove('ttl-in'); void el.offsetWidth; el.classList.add('ttl-in') });
  clearTimeout(enterTimer); enterTimer = setTimeout(()=>{ m.classList.remove('enter','fwd','back','swap'); ['crumb','pageTitle'].forEach(id=>document.getElementById(id)?.classList.remove('ttl-in')) }, 900);
  countUp(m);
  try{ window.pageExtras && pageExtras() }catch(e){}
}
function countUp(root){
  root.querySelectorAll('.stat-value').forEach(el=>{
    const txt = el.textContent.trim();
    if(!/^\d{1,6}$/.test(txt)) return;
    const end = +txt; if(end < 2) return;
    const t0 = performance.now(), dur = Math.min(1100, 500 + end*8);
    const step = now=>{
      if(!el.isConnected) return;
      const k = Math.min(1, (now - t0)/dur), e = 1 - Math.pow(1 - k, 3);
      el.textContent = String(Math.round(end*e));
      if(k < 1) requestAnimationFrame(step); else el.textContent = txt;
    };
    el.textContent = '0'; requestAnimationFrame(step);
  });
}
/* Every action gets a short transition: whatever a tap or click changes inside the page fades and rises in.
   Live data refreshes (no tap just before) and typing in a box don't animate. */
let lastAct = 0;
['pointerup','keydown'].forEach(ev=>document.addEventListener(ev, e=>{
  if(ev==='keydown' && e.key!=='Enter' && e.key!==' ') return;
  const tg = e.target;
  if(tg && tg.closest && tg.closest('input,textarea,select,[contenteditable]')) return;
  lastAct = performance.now();
}, true));
function actIn(el){
  if(!el || el.nodeType!==1 || el.classList.contains('act-in')) return;
  el.classList.add('act-in');
  setTimeout(()=>el.classList.remove('act-in'), 520);
}
(function watchActions(){
  const start = ()=>{
    const main = document.getElementById('main'); if(!main) return setTimeout(start, 200);
    new MutationObserver(list=>{
      if(performance.now() - lastAct > 700) return;
      if(main.classList.contains('enter')) return;   // a page change animates on its own
      const seen = new Set();
      list.forEach(r=>{ if(r.target && r.target.closest && r.target.closest('[data-cd],[data-cdi]')) return; r.addedNodes.forEach(n=>{
        if(n.nodeType!==1) return;
        let el = n;
        // Animate the block that changed, not every small piece inside it.
        if(el.parentElement && el.parentElement!==main && el.matches('tr,li,span,b,i,small,svg,path,img')) el = el.closest('table,ul,ol,section,.card,.tab-panel') || el;
        if(seen.has(el)) return; seen.add(el);
        if(el.closest('.tab-panel.tab-enter')) return;
        actIn(el);
      }) });
    }).observe(main, {childList:true, subtree:true});
  };
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
function ringBell(){
  if(reduceMotion()) return;
  document.querySelectorAll('[data-bell]').forEach(b=>{ b.classList.remove('ring'); void b.offsetWidth; b.classList.add('ring'); setTimeout(()=>b.classList.remove('ring'), 1000) });
}

/* =========================
   HALL OF FAME 3D TROPHY
   The trophy model (/models/trophy.glb) drawn with three.js (/vendor/three, MIT licence).
   Loaded only when the Hall of Fame page opens. It spins all the time (the model's own
   360° animation) and a moving light makes the gold shine as it turns. The drawn
   trophy stays in place until the model is ready, and if 3D isn't available.
   One canvas is kept and moved into the page each time it is drawn again.
   ========================= */
const HOF3D = {state:'idle', canvas:null, renderer:null, scene:null, camera:null, mixer:null, model:null, key:null, clock:null, raf:0, failed:false};

function mountHof3D(){
  const host = document.querySelector('.hof-emblem4:not(.has-pic)');
  if(!host || HOF3D.failed) return;
  if(HOF3D.state==='ready'){ attachHof3D(host); return }
  if(HOF3D.state==='loading') return;
  try{ const c = document.createElement('canvas'); if(!(c.getContext('webgl2') || c.getContext('webgl'))) { HOF3D.failed = true; showHofFallback(); return } }catch{ HOF3D.failed = true; showHofFallback(); return }
  HOF3D.state = 'loading';
  loadHof3D().then(()=>{
    HOF3D.state = 'ready';
    const h = document.querySelector('.hof-emblem4:not(.has-pic)');
    if(h) attachHof3D(h);
  }).catch(e=>{ console.warn('3D trophy not available', e); HOF3D.failed = true; HOF3D.state = 'idle'; showHofFallback() });
}
/* 3D can't run here: show the drawn trophy instead. */
function showHofFallback(){ document.querySelectorAll('.hof-emblem4.wait3d').forEach(el=>{ el.classList.remove('wait3d'); el.classList.add('fallback') }) }
/* Start loading the trophy as soon as the app is idle, so the Hall of Fame shows it straight away. */
function preloadHof3D(){
  if(HOF3D.state!=='idle' || HOF3D.failed) return;
  try{ const c = document.createElement('canvas'); if(!(c.getContext('webgl2') || c.getContext('webgl'))){ HOF3D.failed = true; return } }catch{ HOF3D.failed = true; return }
  HOF3D.state = 'loading';
  loadHof3D().then(()=>{ HOF3D.state = 'ready'; const h = document.querySelector('.hof-emblem4:not(.has-pic)'); if(h) attachHof3D(h) })
    .catch(e=>{ console.warn('3D trophy not available', e); HOF3D.failed = true; HOF3D.state = 'idle'; showHofFallback() });
}
(window.requestIdleCallback || (f=>setTimeout(f, 2500)))(()=>setTimeout(preloadHof3D, 1500));

async function loadHof3D(){
  const THREE = await import('/vendor/three/three.module.min.js');
  const [{GLTFLoader}, {RoomEnvironment}] = await Promise.all([import('/vendor/three/GLTFLoader.js'), import('/vendor/three/RoomEnvironment.js')]);
  const renderer = new THREE.WebGLRenderer({alpha:true, antialias:true, powerPreference:'low-power'});
  renderer.setClearColor(0x000000, 0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.95;
  const scene = new THREE.Scene();
  // Reflections for the metal: a soft studio room.
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.75;
  scene.add(new THREE.AmbientLight(0xffffff, 0.35));
  const fill = new THREE.DirectionalLight(0xfff1d6, 1.1); fill.position.set(-3, 4, 5); scene.add(fill);
  // The shine: a warm light that sweeps across the front again and again.
  const key = new THREE.PointLight(0xfff4dc, 0, 0, 1.6); scene.add(key);
  const gltf = await new GLTFLoader().loadAsync('/models/trophy.glb');
  const model = gltf.scene;
  // Centre the trophy and fit the camera to it.
  const box = new THREE.Box3().setFromObject(model), size = box.getSize(new THREE.Vector3()), centre = box.getCenter(new THREE.Vector3());
  model.position.sub(centre);
  const wrap = new THREE.Group(); wrap.add(model); scene.add(wrap);
  const camera = new THREE.PerspectiveCamera(26, 1, 0.01, 100);
  const fitH = Math.max(size.y, size.x * 1.05) * 0.5, dist = fitH / Math.tan(THREE.MathUtils.degToRad(26/2)) * 1.12;
  camera.position.set(0, size.y*0.06, dist); camera.lookAt(0, 0, 0);
  key.position.set(0, size.y*0.3, dist*0.6);
  let mixer = null;
  if(gltf.animations && gltf.animations.length){ mixer = new THREE.AnimationMixer(model); gltf.animations.forEach(a=>mixer.clipAction(a).play()) }
  Object.assign(HOF3D, {THREE, renderer, scene, camera, mixer, model:wrap, key, canvas:renderer.domElement, clock:new THREE.Clock(), spin:!mixer, size});
  HOF3D.canvas.className = 'he6-canvas';
  HOF3D.canvas.setAttribute('aria-hidden', 'true');
}

function attachHof3D(host){
  if(HOF3D.canvas.parentElement!==host){ host.appendChild(HOF3D.canvas) }
  host.classList.add('has-3d'); host.classList.remove('wait3d');
  const px = Math.round(host.clientWidth * 0.98) || 92;
  HOF3D.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 3));
  HOF3D.renderer.setSize(px, px, false);
  if(!HOF3D.raf) HOF3D.raf = requestAnimationFrame(tickHof3D);
}

function tickHof3D(){
  HOF3D.raf = 0;
  const c = HOF3D.canvas;
  if(!c || !c.isConnected) return;                // left the page: stop until it is drawn again
  if(document.hidden){ HOF3D.raf = requestAnimationFrame(tickHof3D); return }
  const dt = Math.min(HOF3D.clock.getDelta(), 0.1), t = HOF3D.clock.elapsedTime;
  if(HOF3D.mixer) HOF3D.mixer.update(dt);
  if(HOF3D.spin) HOF3D.model.rotation.y += dt * 0.8;
  // Shine: the light glides from left to right across the trophy every 3 seconds, brightest in the middle.
  const k = (t % 3) / 3, s = HOF3D.size;
  HOF3D.key.position.x = (k * 2 - 1) * s.y * 1.1;
  HOF3D.key.intensity = Math.sin(Math.PI * Math.min(1, k * 1.25)) * 3.2 * s.y * s.y;
  HOF3D.renderer.render(HOF3D.scene, HOF3D.camera);
  HOF3D.raf = requestAnimationFrame(tickHof3D);
}

/* =========================
   HEAD TO HEAD 3D SWORDS
   Two swords (/models/sword.glb, KayKit by Kay Lousberg, CC0) drawn with three.js.
   They sway, pull back and clash in the middle with a flash, again and again,
   while a light glides over the steel. The drawn icon stays until the model is
   ready, and if 3D isn't available. One canvas is kept and moved into the page.
   ========================= */
const SW3D = {state:'idle', failed:false, raf:0};

function swordsFallback(){ document.querySelectorAll('.h2h-3d.wait3d').forEach(el=>el.classList.remove('wait3d')) }
function mountSwords3D(){
  const host = document.querySelector('.h2h-3d'); if(!host) return;
  if(SW3D.failed){ swordsFallback(); return }
  if(SW3D.state==='ready'){ attachSwords3D(host); return }
  if(SW3D.state==='loading') return;
  startSwords3D();
}
function startSwords3D(){
  if(SW3D.state!=='idle' || SW3D.failed) return;
  try{ const c = document.createElement('canvas'); if(!(c.getContext('webgl2') || c.getContext('webgl'))){ SW3D.failed = true; swordsFallback(); return } }catch{ SW3D.failed = true; swordsFallback(); return }
  SW3D.state = 'loading';
  loadSwords3D().then(()=>{ SW3D.state = 'ready'; const h = document.querySelector('.h2h-3d'); if(h) attachSwords3D(h) })
    .catch(e=>{ console.warn('3D swords not available', e); SW3D.failed = true; SW3D.state = 'idle'; swordsFallback() });
  // If it takes too long (slow connection), show the drawn swords meanwhile.
  setTimeout(()=>{ if(SW3D.state!=='ready') swordsFallback() }, 4000);
}
// Get the swords ready in the background, so Head to head shows them straight away.
(window.requestIdleCallback || (f=>setTimeout(f, 3000)))(()=>setTimeout(startSwords3D, 2500));

async function loadSwords3D(){
  const THREE = await import('/vendor/three/three.module.min.js');
  const [{GLTFLoader}, {RoomEnvironment}] = await Promise.all([import('/vendor/three/GLTFLoader.js'), import('/vendor/three/RoomEnvironment.js')]);
  const renderer = new THREE.WebGLRenderer({alpha:true, antialias:true, powerPreference:'low-power'});
  renderer.setClearColor(0x000000, 0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.9;
  scene.add(new THREE.AmbientLight(0xffffff, 0.35));
  const fill = new THREE.DirectionalLight(0xdfe9ff, 1.2); fill.position.set(-3, 4, 5); scene.add(fill);
  const key = new THREE.PointLight(0xffffff, 0, 0, 1.6); scene.add(key);
  const flash = new THREE.PointLight(0x9cc8ff, 0, 0, 2); scene.add(flash);

  const gltf = await new GLTFLoader().loadAsync('/models/sword.glb');
  const base = gltf.scene;
  base.traverse(o=>{ if(o.isMesh && o.material){ o.material = o.material.clone(); o.material.metalness = 0.75; o.material.roughness = 0.28 } });
  const box = new THREE.Box3().setFromObject(base), size = box.getSize(new THREE.Vector3()), min = box.min.clone(), ctr = box.getCenter(new THREE.Vector3());
  // Each sword turns around its handle end, like a swing.
  const mk = () => { const m = base.clone(true); m.position.set(-ctr.x, -min.y, -ctr.z); const pivot = new THREE.Group(); pivot.add(m); return pivot };
  const L = mk(), R = mk(), H = size.y;
  L.position.set(-H*0.42, -H*0.48, 0); R.position.set(H*0.42, -H*0.48, 0);
  R.scale.x = -1;    // mirror, so the two guards face each other
  const group = new THREE.Group(); group.add(L, R); scene.add(group);

  // The spark at the crossing point.
  const cv = document.createElement('canvas'); cv.width = cv.height = 128;
  const g2 = cv.getContext('2d'), gr = g2.createRadialGradient(64,64,0,64,64,64);
  gr.addColorStop(0,'rgba(255,255,255,1)'); gr.addColorStop(.25,'rgba(190,220,255,.9)'); gr.addColorStop(.6,'rgba(90,150,255,.25)'); gr.addColorStop(1,'rgba(90,150,255,0)');
  g2.fillStyle = gr; g2.fillRect(0,0,128,128);
  const spark = new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(cv), transparent:true, depthWrite:false, blending:THREE.AdditiveBlending, opacity:0}));
  spark.scale.set(0.01,0.01,1); group.add(spark);

  const camera = new THREE.PerspectiveCamera(28, 1, 0.01, 100);
  const dist = (H*1.05) / Math.tan(THREE.MathUtils.degToRad(14)) * 0.62;
  camera.position.set(0, 0, dist); camera.lookAt(0, 0, 0);
  Object.assign(SW3D, {THREE, renderer, scene, camera, group, L, R, key, flash, spark, H, dist, clock:new THREE.Clock(), canvas:renderer.domElement});
  SW3D.canvas.className = 'sw3d-canvas';
  SW3D.canvas.setAttribute('aria-hidden', 'true');
}

function attachSwords3D(host){
  if(SW3D.canvas.parentElement!==host) host.appendChild(SW3D.canvas);
  host.classList.add('has-3d'); host.classList.remove('wait3d');
  const px = Math.round(host.clientWidth) || 120;
  SW3D.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 3));
  SW3D.renderer.setSize(px, px, false);
  if(!SW3D.raf) SW3D.raf = requestAnimationFrame(tickSwords3D);
}

const swEase = {
  out: k => 1 - Math.pow(1-k, 3),
  in: k => k*k*k,
  inOut: k => k<.5 ? 4*k*k*k : 1 - Math.pow(-2*k+2, 3)/2,
};
function tickSwords3D(){
  SW3D.raf = 0;
  const c = SW3D.canvas; if(!c || !c.isConnected) return;
  if(document.hidden){ SW3D.raf = requestAnimationFrame(tickSwords3D); return }
  SW3D.clock.getDelta();
  const t = SW3D.clock.elapsedTime, P = 3.6, k = (t % P) / P, H = SW3D.H;
  // Angles from upright: crossed at 38°, pulled back to 62°, then a quick swing in.
  const cross = 0.66, back = 1.08;
  let a;
  if(k < 0.45) a = cross + (back - cross) * swEase.inOut(k / 0.45);            // pull back
  else if(k < 0.56) a = back - (back - cross + 0.06) * swEase.in((k - 0.45) / 0.11);   // swing in
  else if(k < 0.7) a = cross - 0.06 + 0.06 * swEase.out((k - 0.56) / 0.14);    // small recoil
  else a = cross;
  SW3D.L.rotation.z = -a; SW3D.R.rotation.z = a;
  // Impact: flash, spark and a tiny shake.
  const hit = k >= 0.56 ? Math.max(0, 1 - (k - 0.56) / 0.2) : 0;
  const s = 0.2 + H * 0.9 * swEase.out(1 - hit) * (hit>0 ? 1 : 0);
  SW3D.spark.material.opacity = hit * 0.95;
  SW3D.spark.scale.set(s, s, 1);
  SW3D.spark.position.set(0, -H*0.48 + H*0.42/Math.tan(cross), 0.2);   // where the blades meet
  SW3D.flash.position.set(0, SW3D.spark.position.y, H*0.6);
  SW3D.flash.intensity = hit * 6 * H * H;
  const shake = hit * 0.025;
  SW3D.group.position.set(Math.sin(t*90) * shake * H, 0, 0);
  // Slow turn, so the swords read as solid.
  SW3D.group.rotation.y = Math.sin(t * 0.7) * 0.42;
  SW3D.group.rotation.x = Math.sin(t * 0.5) * 0.08;
  // Shine: a light glides across every 3 seconds.
  const q = (t % 3) / 3;
  SW3D.key.position.set((q * 2 - 1) * H * 1.2, H * 0.3, SW3D.dist * 0.6);
  SW3D.key.intensity = Math.sin(Math.PI * Math.min(1, q * 1.25)) * 2.6 * H * H;
  SW3D.renderer.render(SW3D.scene, SW3D.camera);
  SW3D.raf = requestAnimationFrame(tickSwords3D);
}

/* Init */
boot();
