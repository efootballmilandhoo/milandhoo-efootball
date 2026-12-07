"""One small colour palette for the whole app.
Every colour written in the styles is moved to the nearest colour of this palette at build time,
so the app uses a few deliberate shades instead of dozens of near-duplicates."""
import re

# Neutrals: one navy-grey ramp. Brand blue. Green (live, win). Red (loss, danger).
# Gold (titles). Bronze (3rd place). Nothing else.
PALETTE = {
  # neutrals
  'n0':'#FFFFFF','n50':'#F5F7FB','n100':'#EDF1F7','n200':'#DFE5EF','n300':'#C3CCDB','n400':'#94A0B6',
  'n500':'#66738C','n600':'#47536D','n700':'#2C3852','n800':'#1A2540','n850':'#141E35','n900':'#0E1A33','n950':'#0A1222',
  # blue
  'b50':'#EAF0FF','b100':'#D3E0FF','b300':'#8EB0FF','b400':'#5A8DFF','b500':'#1F63FF','b600':'#1550D6','b700':'#1C3D8F','b800':'#172C5E','b900':'#13234A',
  # green
  'g50':'#E5F6ED','g300':'#86E3B4','g500':'#1FB86A','g600':'#11864D','g900':'#11301F',
  # red
  'r50':'#FDECEC','r500':'#E5484D','r700':'#B4232A','r900':'#3A1719',
  # gold
  'y50':'#FFF4D4','y300':'#FFD66B','y500':'#F5B400','y700':'#7A5300','y900':'#3A2E0E',
  # bronze
  'o50':'#FAEDE2','o500':'#C27A3E','o800':'#5A3B24',
}
KEEP = {'#000000','#000'}   # pure black (shadows)
BRAND = ['#DD2A7B','#F58529','#8134AF','#515BD4','#FEDA77','#1877F2','#25D366','#E1306C','#C13584','#FD1D1D','#F77737','#FCAF45','#405DE6','#5851DB','#833AB4']   # social logos keep their own colours

def _lab(h):
    h = h.lstrip('#')
    if len(h)==3: h=''.join(c*2 for c in h)
    r,g,b = [int(h[i:i+2],16)/255 for i in (0,2,4)]
    def lin(c): return c/12.92 if c<=0.04045 else ((c+0.055)/1.055)**2.4
    r,g,b = lin(r),lin(g),lin(b)
    x=(r*0.4124+g*0.3576+b*0.1805)/0.95047; y=(r*0.2126+g*0.7152+b*0.0722); z=(r*0.0193+g*0.1192+b*0.9505)/1.08883
    f=lambda t: t**(1/3) if t>0.008856 else 7.787*t+16/116
    fx,fy,fz=f(x),f(y),f(z)
    return (116*fy-16, 500*(fx-fy), 200*(fy-fz))
_P = [(v.upper(), _lab(v)) for v in PALETTE.values()]
_cache = {}
# Colours with a fixed role go to their token directly.
ROLE = {
  '#0B1B3F':'#0E1A33', '#1463FF':'#1F63FF', '#0B4BD1':'#1550D6', '#3D8BFF':'#5A8DFF', '#E3EDFF':'#EAF0FF',
  '#2AABEE':'#1F63FF', '#229ED9':'#1F63FF', '#1E95DA':'#1550D6', '#1A86D6':'#1550D6', '#36B6F5':'#1F63FF', '#1E96D4':'#1550D6',
  '#0B78B8':'#1550D6', '#1478B8':'#1550D6', '#1569C7':'#1550D6', '#2E6BFF':'#1F63FF', '#5EC8FF':'#5A8DFF',
  '#10B981':'#1FB86A', '#0F7A4A':'#11864D', '#0B6B40':'#11864D', '#2FBF77':'#1FB86A',
  '#F5C542':'#F5B400', '#FFE38A':'#FFD66B',
}
def nearest(hexc):
    k = hexc.upper()
    if len(k)==4: k = '#'+''.join(c*2 for c in k[1:])
    if k in KEEP or k in BRAND: return hexc
    if k in ROLE: return ROLE[k]
    if k in _cache: return _cache[k]
    L = _lab(k)
    # weight lightness a little less than hue, so tints stay tints
    best = min(_P, key=lambda p: (p[1][0]-L[0])**2*0.8 + (p[1][1]-L[1])**2 + (p[1][2]-L[2])**2)[0]
    _cache[k] = best; return best

def quantize(css):
    css = re.sub(r'#[0-9a-fA-F]{6}\b|#[0-9a-fA-F]{3}\b(?![0-9a-fA-F])', lambda m: nearest(m.group(0)), css)
    def rgba(m):
        r,g,b,a = m.group(1),m.group(2),m.group(3),m.group(4)
        h = '#%02X%02X%02X' % (int(r),int(g),int(b))
        n = nearest(h).lstrip('#')
        return f'rgba({int(n[0:2],16)},{int(n[2:4],16)},{int(n[4:6],16)},{a})'
    css = re.sub(r'rgba\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*,\s*([\d.]+)\s*\)', rgba, css)
    return css
