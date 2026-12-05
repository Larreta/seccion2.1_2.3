import json, pathlib, re, math, html
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, PageBreak, Table, TableStyle, KeepTogether, Preformatted, Image
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.lib import colors
from reportlab.graphics.shapes import Drawing, Line, Polygon, Circle, String
P=pathlib.Path(__file__).resolve().parent.parent;D=json.load(open(P/'fuentes'/'contenido.json',encoding='utf8'));E=D['exercises']
import os
FONT_DIR=os.environ.get('KOLMAN_FONT_DIR',str(P/'fuentes'/'fonts'))
for name,fn in [('DV','DejaVuSans.ttf'),('DVB','DejaVuSans-Bold.ttf'),('DVM','DejaVuSansMono.ttf')]:pdfmetrics.registerFont(TTFont(name,str(pathlib.Path(FONT_DIR)/fn)))
S=getSampleStyleSheet()
for st in S.byName.values():st.fontName='DV'
S.add(ParagraphStyle(name='Body2',fontName='DV',fontSize=9.3,leading=15,spaceAfter=9,textColor=colors.HexColor('#25382e')))
S.add(ParagraphStyle(name='Title2',fontName='DVB',fontSize=25,leading=32,spaceAfter=20,textColor=colors.black))
S.add(ParagraphStyle(name='Heading2x',fontName='DVB',fontSize=15,leading=22,spaceAfter=12,textColor=colors.black))
S.add(ParagraphStyle(name='Step2',fontName='DVB',fontSize=10.5,leading=16,spaceBefore=8,spaceAfter=7,textColor=colors.black))
S.add(ParagraphStyle(name='Tiny2',fontName='DV',fontSize=8,leading=12,textColor=colors.HexColor('#64796a'),spaceAfter=10))
S.add(ParagraphStyle(name='Code2',fontName='DVM',fontSize=6.6,leading=10,spaceAfter=8))
class BracketTable(Table):
 def draw(self):
  super().draw()
  self.canv.setStrokeColor(colors.HexColor('#385345'));self.canv.setLineWidth(1)
  for x,dx in [(0,6),(self._width,-6)]:
   self.canv.line(x,0,x+dx,0);self.canv.line(x,self._height,x+dx,self._height)
def para(t,style='Body2'):return Paragraph(html.escape(t).replace('\n','<br/>'),S[style])
def content(txt):
 txt=re.sub(r'sqrt\((\d+)\)',r'√\1',txt)
 out=[];pos=0
 for m in re.finditer(r'\[\[.*?\]\]',txt):
  if txt[pos:m.start()].strip():out.append(para(txt[pos:m.start()]))
  rows=[r.split(',') for r in re.split(r'\],\s*\[',m.group()[2:-2])]
  t=BracketTable([[para(c.strip(),'Tiny2') for c in r] for r in rows],colWidths=[min(65,465/len(rows[0]))]*len(rows[0]),hAlign='LEFT')
  t.setStyle(TableStyle([('LEFTPADDING',(0,0),(-1,-1),10),('RIGHTPADDING',(0,0),(-1,-1),10),('TOPPADDING',(0,0),(-1,-1),2),('BOTTOMPADDING',(0,0),(-1,-1),2),('LINEBEFORE',(0,0),(0,-1),1,colors.HexColor('#385345')),('LINEAFTER',(-1,0),(-1,-1),1,colors.HexColor('#385345'))]));out.extend([t,Spacer(1,10)]);pos=m.end()
 if txt[pos:].strip():out.append(para(txt[pos:]))
 return out

def diagram(e,A=None,label=''):
 A=A or e.get('matrix');w=450;h=270;dr=Drawing(w,h)
 if e['lab']=='transform':
  pts=e['points'];im=[(A[0][0]*x+A[0][1]*y,A[1][0]*x+A[1][1]*y) for x,y in pts];v=max(2,max(abs(c) for p in pts+im for c in p))*1.17;scale=min(w-60,h-48)/(2*v)
  def xy(x,y):return w/2+x*scale,h/2+y*scale
  tick=max(1,math.ceil(v/6))
  for k in range(-math.floor(v/tick),math.floor(v/tick)+1):
   t=k*tick;x,y=xy(t,0);dr.add(Line(x,24,x,h-24,strokeColor=colors.HexColor('#e4eae5'),strokeWidth=.4));x0,y0=xy(0,t);dr.add(Line(30,y0,w-30,y0,strokeColor=colors.HexColor('#e4eae5'),strokeWidth=.4))
   if t:dr.add(String(x+2,h/2-11,str(t),fontName='DV',fontSize=6.5));dr.add(String(w/2+4,y0+2,str(t),fontName='DV',fontSize=6.5))
  dr.add(Line(30,h/2,w-25,h/2,strokeColor=colors.gray,strokeWidth=.7));dr.add(Line(w/2,20,w/2,h-20,strokeColor=colors.gray,strokeWidth=.7))
  for p,col,fill in [(pts,'#6d96ca','#eff4fa'),(im,'#24764f','#e5f1e9')]:
   dr.add(Polygon([c for x,y in p for c in xy(x,y)],strokeColor=colors.HexColor(col),fillColor=colors.HexColor(fill),fillOpacity=.45,strokeWidth=1.4))
  if len(pts)<15:
   for i,(x,y) in enumerate(im):
    xx,yy=xy(x,y);dr.add(Circle(xx,yy,2,fillColor=colors.HexColor('#24764f'),strokeColor=None));dr.add(String(xx+4,yy+4,'V'+str(i+1)+'′',fontName='DV',fontSize=7))
  dr.add(String(32,9,'Azul: original  |  Verde: imagen  |  '+label,fontName='DV',fontSize=7))
 elif e['lab']=='graph':
  n=len(A);loc=[(w/2+100*math.cos(2*math.pi*i/n+math.pi/2),h/2+100*math.sin(2*math.pi*i/n+math.pi/2)) for i in range(n)]
  for i,row in enumerate(A):
   for j,bit in enumerate(row):
    if not bit:continue
    x,y=loc[i];u,v=loc[j];dx=u-x;dy=v-y;dist=math.hypot(dx,dy);off=3 if A[j][i] else 0;nx=-dy/dist;ny=dx/dist;u-=dx/dist*15;v-=dy/dist*15;x+=dx/dist*15;y+=dy/dist*15;x+=nx*off;y+=ny*off;u+=nx*off;v+=ny*off
    dr.add(Line(x,y,u,v,strokeColor=colors.HexColor('#73a08a'),strokeWidth=1));a=math.atan2(dy,dx);dr.add(Polygon([u,v,u-6*math.cos(a-.4),v-6*math.sin(a-.4),u-6*math.cos(a+.4),v-6*math.sin(a+.4)],fillColor=colors.HexColor('#24764f'),strokeColor=None))
  for i,(x,y) in enumerate(loc):dr.add(Circle(x,y,13,fillColor=colors.HexColor('#edf5ef'),strokeColor=colors.HexColor('#8eaf9c')));dr.add(String(x,y-3,'P'+str(i+1),textAnchor='middle',fontName='DVB',fontSize=8))
  dr.add(String(30,9,label,fontName='DV',fontSize=7))
 return dr

def exercise(e):
 out=[para('SECCIÓN '+e['section']+' · '+e['kind'].upper(),'Tiny2'),para(e['number']+' · '+e['title'],'Heading2x')]
 if e.get('status'):out+=[para('ALCANCE: '+e['status'],'Step2')]
 out+=[para('Enunciado y datos','Step2')]+content(e['statement'])
 originals={'2.2-2':['graficas_2_2_2.png'],'2.3-14':['objetivo_2_3_14a.png','objetivo_2_3_14b.png'],'2.3-15':['objetivo_2_3_15a.png','objetivo_2_3_15b.png']}
 for name in originals.get(e['id'],[]):
  from PIL import Image as PILImage
  path=P/'enunciados'/name; w,h=PILImage.open(path).size; scale=min(1.15,450/w,230/h)
  out += [para('Figura del enunciado original','Step2'),Image(str(path),width=w*scale,height=h*scale),Spacer(1,12)]
 for i,st in enumerate(e['steps']):out+=[para(str(i+1)+'. '+st['title'],'Step2')]+content(st['body'])
 out += [para('Respuesta al ejercicio completo','Step2')]+content(e['result'])
 if e['lab'] in ['transform','graph']:
  for variant in e.get('variants') or [dict(matrix=e['matrix'],label='')]:out+=[KeepTogether([para('Representación gráfica '+variant.get('label',''),'Step2'),diagram(e,variant['matrix'],variant.get('label',''))]),Spacer(1,12)]
 if e.get('code'):
  out.append(para('MATLAB · código reproducible','Step2'))
  # split long source rows without changing downloadable .m code
  import textwrap
  text='\n'.join('\n'.join(textwrap.wrap(line,95,replace_whitespace=False,drop_whitespace=False)) or ' ' for line in e['code'].split('\n'))
  out.append(Preformatted(text,S['Code2']))
 return out

def page(c,d):
 c.saveState();c.setStrokeColor(colors.HexColor('#c8d9ce'));c.line(48,805,547,805);c.setFont('DV',7);c.setFillColor(colors.HexColor('#587360'));c.drawString(48,815,'ÁLGEBRA PASO A PASO · KOLMAN / HILL · OCTAVA EDICIÓN');c.drawString(48,28,'Capítulo 2 · Guía de estudio y soluciones propias');c.drawRightString(547,28,str(d.page));c.restoreState()
def save(file,story):SimpleDocTemplate(str(file),pagesize=(595,842),leftMargin=48,rightMargin=48,topMargin=55,bottomMargin=48,title='Álgebra paso a paso · Kolman · Capítulo 2',author='Guía de estudio').build(list(story),onFirstPage=page,onLaterPages=page)
def theory(sec):
 out=[para('Sección '+sec,'Title2')]
 for title,body in D['theory'][sec]:out+=[para(title,'Heading2x'),para(body)]
 return out
cover=[Spacer(1,65),para('Álgebra\npaso a paso','Title2'),para('Secciones 2.1 · 2.2 · 2.3','Heading2x'),para('Teoría, soluciones didácticas y laboratorios'),Spacer(1,25),para('Basado en los ejercicios aportados de Álgebra lineal, Bernard Kolman y David R. Hill, octava edición. Esta guía contiene desarrollos propios; no sustituye el libro.'),para('57 ejercicios: 16 en 2.1, 20 en 2.2 y 21 en 2.3. La sección 2.3 no contiene ejercicios teóricos.'),para('Alcance de los objetos MATLAB','Heading2x'),para('En 2.3 ML.3 falta la casa original para fijar su área numérica. En ML.4 falta el extremo original de la flecha para fijar sus coordenadas numéricas. En ML.6 falta el paralelogramo original de planelt. Se incluyen los resultados generales demostrados y ejemplos de laboratorio expresamente identificados como reemplazos. Estas partes no se presentan como resueltas numéricamente.'),para('Fe de erratas: 2.1.4 anuncia B⁴ pero define tres coordenadas; se estudia la función explícita de tres coordenadas.'),PageBreak()]
for e in E:save(P/'pdf'/f"{e['id']}.pdf",exercise(e))
allstory=list(cover)
for sec in ['2.1','2.2','2.3']:
 story=theory(sec)
 for e in E:
  if e['section']==sec:story += [PageBreak()]+exercise(e)
 save(P/'pdf'/f'Seccion_{sec}.pdf',story)
 allstory += story+[PageBreak()]
save(P/'pdf'/'Portada.pdf',cover[:-1])
import fitz
merged=fitz.open()
for name in ['Portada.pdf','Seccion_2.1.pdf','Seccion_2.2.pdf','Seccion_2.3.pdf']:
 part=fitz.open(P/'pdf'/name);merged.insert_pdf(part);part.close()
for i,pg in enumerate(merged):
 pg.add_redact_annot(fitz.Rect(520,800,552,827),fill=(1,1,1));pg.apply_redactions()
 pg.insert_text((500,815),str(i+1),fontsize=8,color=(.3,.4,.35))
toc=[]
lengths=[len(fitz.open(P/'pdf'/f'Seccion_{sec}.pdf')) for sec in ['2.1','2.2','2.3']]
offset=len(merged)-sum(lengths)
for sec,length in zip(['2.1','2.2','2.3'],lengths):
 toc.append([1,'Sección '+sec,offset+1])
 texts=[' '.join(merged[i].get_text().split()) for i in range(offset,offset+length)]
 for e in E:
  if e['section']!=sec:continue
  needle=e['number']+' · '+e['title']
  found=next((i for i,t in enumerate(texts) if needle in t),None)
  if found is not None:toc.append([2,needle,offset+found+1])
 offset+=length
merged.set_toc(toc)
merged.save(P/'pdf'/'Solucion_general.pdf');merged.close()
(P/'pdf'/'Portada.pdf').unlink()
(P/'matlab').mkdir(exist_ok=True)
for e in E:
 if e.get('code'):(P/'matlab'/e.get("matlabFile", "seccion_"+e["id"].replace(".","_").replace("-","_")+".m")).write_text('% '+e['id']+' '+e['title']+'\n% '+e.get('status','Ejercicio resuelto')+'\n'+e['code']+'\n',encoding='utf8')
print('Generated',len(list((P/'pdf').glob('*.pdf'))),'PDFs')
