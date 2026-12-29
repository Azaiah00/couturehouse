"""Build the same one-page summary linked from the agency and organization pages."""
from pathlib import Path
from reportlab.pdfgen.canvas import Canvas
from reportlab.lib.utils import ImageReader, simpleSplit
from reportlab.lib.colors import HexColor
from reportlab.pdfbase.pdfmetrics import stringWidth
from io import BytesIO
from PIL import Image
root=Path(__file__).resolve().parents[1]/'public'
c=Canvas(str(root/'Couture-House-Capabilities.pdf'),pagesize=(612,792),invariant=1)
c.setTitle('Couture House Co. | Studio capabilities')
c.setAuthor('Couture House Co.')
ink='#141613';lime='#D8FF62';paper='#F5F2EA';moss='#345834'
def box(x,y,w,h,col):
 c.setFillColor(HexColor(col));c.rect(x,792-y-h,w,h,fill=1,stroke=0)
def title(x,y,s,size=11,font="Helvetica",color=ink):
 assert x+stringWidth(s,font,size)<598,s
 c.setFillColor(HexColor(color));c.setFont(font,size);c.drawString(x,792-y,s)
def para(x,y,w,s,limit,sz=11.2):
 lines=simpleSplit(s,"Helvetica",sz,w)
 assert y+15*(len(lines)-1)<limit,(s,lines)
 for i,l in enumerate(lines):title(x,y+15*i,l,sz)
def link(x,y,label,url,col=moss,sz=10):
 title(x,y,label,sz,'Helvetica-Bold',col);w=stringWidth(label,'Helvetica-Bold',sz)
 box(x,y+2,w,.65,col);c.linkURL(url,(x,792-y-4,x+w,792-y+sz+3),relative=0,thickness=0)
def art(file,x,y,w,h):
 img=Image.open(root/file).convert('RGB');img.thumbnail((round(w*3),round(h*3)))
 f=BytesIO();img.save(f,'JPEG',quality=92);f.seek(0)
 c.drawImage(ImageReader(f),x,792-y-h,width=w,height=h,preserveAspectRatio=True,anchor='c')
box(0,0,612,792,paper);box(0,0,612,169,ink)
title(40,35,'COUTURE HOUSE CO.',11,'Helvetica-Bold',lime); title(353,35,'CAPABILITIES   /   STUDIO PROFILE',9,'Helvetica-Bold',paper)
title(39,90,'Creative design',45,'Times-Roman',paper);title(40,135,'+ technology',45,'Times-Italic',paper)
art('work/partnership/podcast-live-merch.webp',458,47,116,114)
title(40,198,'01    /    WHAT WE DELIVER',10,'Helvetica-Bold',moss)
for i,(heading,body) in enumerate([
 ('Websites + commerce','Responsive websites, storefronts, booking paths, migration, editor training and launch checks.'),
 ('Design + production','Campaign graphics, short videos, motion titles, dialogue editing, original music and social cutdowns.'),
 ('Software + workflows','Client portals, staff dashboards, intake automation and AI pilots with human review and exception handling.')]):
 y=228+48*i;title(40,y,heading,16,'Times-Roman');para(230,y-2,339,body,y+30)
box(40,354,532,.7,'#888B7D');title(40,379,'02    /    SELECTED WORK',10,'Helvetica-Bold',moss)
for i,(name,body,label,path) in enumerate([
 ('Emblazon Arts','Exhibitions, public programs and an archive. We verified 24 redirects at launch.','View arts archive','case-studies/emblazon-arts/'),
 ('Sacrificial Conversations','Apparel design, campaign films and online shopping for one collection.','See the campaign','case-studies/sacrificial-conversations/'),
 ('Majestic Contracting','Separate paths for residential, commercial and public-sector inquiries.','View the site work','case-studies/majestic-contracting/')]):
 x=40+182*i;title(x,409,name,14.2,'Times-Bold');para(x,432,163,body,502,10.6);link(x,514,label,'https://couturehouse.co/'+path)
box(40,535,532,.7,'#888B7D');title(40,560,'03    /    WORKING TOGETHER',10,'Helvetica-Bold',moss)
title(40,591,'Frederick Sales Jr.',18,'Times-Roman');title(310,591,'Azaiah Wood',18,'Times-Roman')
title(40,610,'Creative direction, design and production');title(310,610,'Development, integration and handoff')
para(40,643,520,'Work directly with the studio or bring us into an agency team. We agree on deliverables, review dates, project ownership, testing and support costs before starting. Send your brief, target audience and deadline.',696)
box(0,706,612,86,ink);title(40,731,'REAL ADVANCEMENT LLC    /    OPERATING AS COUTURE HOUSE CO.',9,'Helvetica-Bold',paper)
for x,t,url in [(40,'hello@couturehouse.co','mailto:hello@couturehouse.co'),(264,'703-399-4394','tel:+17033994394'),(421,'couturehouse.co','https://couturehouse.co/')]:link(x,764,t,url,lime,12)
c.showPage();c.save()
