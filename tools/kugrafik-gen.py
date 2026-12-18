# Erzeugt isometrische SVG-Szenen fuer KuGrafik.astro
import math
C=math.cos(math.pi/6); S=0.5
class Scene:
    def __init__(s,ox,oy,k=1.0): s.ox,s.oy,s.k=ox,oy,k; s.out=[]; s.i=0
    def P(s,x,y,z): return (s.ox+(x-y)*C*s.k, s.oy+(x+y)*S*s.k-z*s.k)
    def pts(s,ps): return ' '.join(f'{a:.1f},{b:.1f}' for a,b in (s.P(*p) for p in ps))
    def poly(s,ps,cls,step=True,extra=''):
        s.out.append(f'<polygon class="{cls}" style="--i:{s.i}" points="{s.pts(ps)}" pathLength="1"{extra}/>')
        if step: s.i+=1
    def line(s,ps,cls,step=False,id=None):
        d='M'+' L'.join(f'{a:.1f} {b:.1f}' for a,b in (s.P(*p) for p in ps))
        s.out.append(f'<path {"id=%s "%chr(34)+id+chr(34) if id else ""}class="{cls}" style="--i:{s.i}" d="{d}" pathLength="1"/>')
        if step: s.i+=1
    def box(s,x,y,z,w,d,h,top='t',l='l',r='r',step=True):
        x1,y1,z1=x+w,y+d,z+h
        s.poly([(x,y,z1),(x1,y,z1),(x1,y1,z1),(x,y1,z1)],'f '+top,False)
        s.poly([(x,y1,z),(x1,y1,z),(x1,y1,z1),(x,y1,z1)],'f '+l,False)
        s.poly([(x1,y,z),(x1,y1,z),(x1,y1,z1),(x1,y,z1)],'f '+r,False)
        if step: s.i+=1
    # Rechteck auf Flaeche y=const (laeuft entlang x) bzw. x=const (entlang y)
    def ry(s,y,x0,z0,w,h,cls):
        s.poly([(x0,y,z0),(x0+w,y,z0),(x0+w,y,z0+h),(x0,y,z0+h)],cls,False)
    def rx(s,x,y0,z0,w,h,cls):
        s.poly([(x,y0,z0),(x,y0+w,z0),(x,y0+w,z0+h),(x,y0,z0+h)],cls,False)
    def grid_y(s,y,x0,x1,z0,z1,nx,nz,cls='f win',gap=2.2):
        cw=(x1-x0)/nx; ch=(z1-z0)/nz
        for a in range(nx):
            for b in range(nz): s.ry(y,x0+a*cw+gap/2,z0+b*ch+gap/2,cw-gap,ch-gap,cls)
    def grid_x(s,x,y0,y1,z0,z1,ny,nz,cls='f win',gap=2.2):
        cw=(y1-y0)/ny; ch=(z1-z0)/nz
        for a in range(ny):
            for b in range(nz): s.rx(x,y0+a*cw+gap/2,z0+b*ch+gap/2,cw-gap,ch-gap,cls)
    def svg(s): return '\n'.join(s.out)

def ground(s,x,y,w,d):
    s.poly([(x,y,0),(x+w,y,0),(x+w,y+d,0),(x,y+d,0)],'f g')

scenes={}
# 1 Privatkunden: Einfamilienhaus mit PV, Waermepumpe
s=Scene(152,74,1.38); ground(s,-8,-8,92,76)
s.box(0,0,0,58,40,30)
# Satteldach, First entlang x bei y=20
s.poly([(0,0,30),(58,0,30),(58,20,48),(0,20,48)],'f t2',False)
s.poly([(0,20,48),(58,20,48),(58,40,30),(0,40,30)],'f roof')
s.poly([(58,0,30),(58,40,30),(58,20,48)],'f r')
# PV auf vorderer Dachflaeche
for k in range(3):
    x0=6+k*16
    s.poly([(x0,23,46.2),(x0+14,23,46.2),(x0+14,37,32.2),(x0,37,32.2)],'f pv',False)
s.i+=1
s.grid_y(40,4,22,6,24,1,2); s.grid_y(40,36,52,6,24,1,2); s.ry(40,25,0,9,20,'f door')
s.grid_x(58,6,34,8,24,2,2)
# Waermepumpe
s.box(66,14,0,14,9,12,'t','l','r')
s.out.append(f'<ellipse class="f fanring" style="--i:{s.i}" cx="{s.P(80,18.5,6)[0]:.1f}" cy="{s.P(80,18.5,6)[1]:.1f}" rx="3.4" ry="6" pathLength="1"/>')
c=s.P(80,18.5,6); s.out.append(f'<g class="fan" style="transform-origin:{c[0]:.1f}px {c[1]:.1f}px"><path class="blade" d="M{c[0]:.1f} {c[1]-5:.1f}V{c[1]+5:.1f}M{c[0]-3:.1f} {c[1]:.1f}H{c[0]+3:.1f}"/></g>')
s.i+=1
s.line([(54,36,34.5),(56,40,30),(56,40,1),(58,40,1),(58,23,1),(66,23,1)],'d r',True,'kg-p1')
s.out.append('<path class="shine" d="M%s"/>'%' L'.join(f'{a:.1f} {b:.1f}' for a,b in (s.P(*p) for p in [(8,30,39.2),(50,30,39.2)])))
scenes['people']=s.svg()

# 2 Gewerbe: Halle + Buerotrakt
s=Scene(150,64,1.18); ground(s,-8,-8,120,74)
s.box(0,0,0,74,52,30)
s.box(74,6,0,30,40,46)
# Tore an Halle (Flaeche y=52)
for k in range(3): s.ry(52,8+k*22,0,16,20,'f gate')
s.grid_y(52,4,70,23,28,6,1,'f win')
s.grid_y(46,76,102,4,44,3,5); s.grid_x(104,8,44,4,44,4,5)
# Dachaufbauten
s.box(20,14,30,16,10,6,'t','l','r'); s.box(46,20,30,14,12,7,'t','l','r')
c=s.P(53,26,37); s.out.append(f'<ellipse class="f fanring" style="--i:{s.i}" cx="{c[0]:.1f}" cy="{c[1]:.1f}" rx="6.5" ry="3.8" pathLength="1"/>')
s.out.append(f'<g class="fan" style="transform-origin:{c[0]:.1f}px {c[1]:.1f}px"><path class="blade" d="M{c[0]-5:.1f} {c[1]:.1f}H{c[0]+5:.1f}M{c[0]:.1f} {c[1]-3:.1f}V{c[1]+3:.1f}"/></g>')
s.i+=1
s.line([(4,52,27),(70,52,27),(74,46,27),(74,46,40)],'d r',True,'kg-p2')
scenes['factory']=s.svg()

# 3 Bautraeger: Rohbau + Kran
s=Scene(160,104,1.02); ground(s,-30,-8,110,70)
mx,my=-20,30
s.box(mx-2,my-2,0,4,4,72,'t','l','r')
s.line([(mx-2,my+2,4),(mx+2,my+2,14),(mx-2,my+2,24),(mx+2,my+2,34),(mx-2,my+2,44),(mx+2,my+2,54),(mx-2,my+2,64)],'d k thin',True)
for f in range(3):
    s.box(0,0,f*12,56,40,2.5,'t','l','r')
    for (px,py) in [(2,38),(28,38),(54,38),(54,20),(54,2)]:
        s.box(px-1,py-1,f*12+2.5,2,2,9.5,'t','l','r',False)
    s.i+=1
s.box(0,0,36,56,40,2.5,'t','l','r')
s.line([(0,40,38.5),(56,40,38.5),(56,0,38.5),(56,0,50),(56,40,50),(0,40,50),(0,40,38.5)],'d r thin',True)
s.line([(56,40,38.5),(56,40,50)],'d r thin',True)
s.box(mx-16,my-2,68,9,4,5,'t','l','r')
s.box(mx-16,my-1,73,80,2,2.5,'t','l','r')
s.line([(mx-14,my,73),(mx,my,84),(mx+44,my,73)],'d k thin',True)
t0=s.P(36,my,73); t1=s.P(36,my,58)
s.out.append(f'<g class="hook"><path class="d k thin" style="--i:{s.i}" d="M{t0[0]:.1f} {t0[1]:.1f}L{t1[0]:.1f} {t1[1]:.1f}" pathLength="1"/>')
s.i+=1
b=[s.P(28,my-3,58),s.P(44,my-3,58),s.P(44,my+3,58),s.P(28,my+3,58)]
s.out.append(f'<polygon class="f beam" style="--i:{s.i}" points="{" ".join(f"{a:.1f},{c:.1f}" for a,c in b)}" pathLength="1"/></g>')
s.i+=1
scenes['crane']=s.svg()

# 4 Oeffentlich: Kulturbau mit Kolonnade
s=Scene(152,72,1.14); ground(s,-10,-10,124,80)
s.box(-4,-4,0,112,62,3,'t','l','r')
s.box(0,0,3,104,48,26)
s.box(-2,-2,29,108,52,2.5,'t2','l','r')
s.box(30,6,31.5,44,34,12)
# Kolonnade vor Flaeche y=48
for k in range(9): s.box(4+k*12,50,3,2.6,2.6,26,'t','l','r',False)
s.i+=1
s.grid_y(48,4,104,6,26,8,1,'f win ww')
s.grid_x(104,4,44,8,26,4,2,'f win ww')
s.grid_y(40,32,72,33.5,42,5,1,'f win')
s.line([(-10,62,0),(50,62,0),(50,58,0),(50,58,3)],'d r',True,'kg-p4')
scenes['public']=s.svg()

import json
json.dump(scenes,open('/tmp/iso/scenes.json','w'))
print({k:len(v) for k,v in scenes.items()})
