# Original short typeset fragments and values for an engraved circular star table.
pages=Image.new('L',(2048,1432))
pen=ImageDraw.Draw(pages)
def serif(n,wt=510,f='Cormorant.ttf'):
    a=ImageFont.truetype(str(FONTS/f),n)
    a.set_variation_by_axes([wt])
    return a
cols=["And over the face of the waters there was silence. A point of light came down and rested there. Where it touched the deep, a circle was drawn, and the circle widened unto the ends of the sea.",
      "In every drop there hung a little heaven, and in the heart of each a star. The waters stood as walls on either side, and the traveller set his foot upon a path of light.",
      "Out of a cloud a stair arose, and every stone was burnished as the morning. He lifted up his eyes. A wheel turned in a wheel, and the living wings were full of eyes.",
      "Beneath a moon of fire the tower rose. The tongues of men divided, and their words went up like leaves caught in a mighty wind. The leaves became a book of many voices.",
      "And one among them lifted up a hand. At his finger was a spark. The sky unfolded and its letters were as stars. A voice passed over all the waters once again.",
      "At dawn he stood before the sea. The waves had taken back the path behind him. The light was in his hand, and when he opened it he saw the way before him."]
for i in [0,1]:
    x=i*1024
    pen.text((x+512,142),['F I A T    L U X','A D    A S T R A'][i],font=serif(53,520,'Cinzel.ttf'),anchor='mm',fill=246)
    pen.text((x+512,1297),['I','II'][i],font=serif(39,580,'Cinzel.ttf'),anchor='mm',fill=245)
    for xx in [118,906]:
        pen.line((x+xx,205,x+1024-xx,205),width=2,fill=221)
        pen.line((x+xx,1246,x+1024-xx,1246),width=2,fill=221)
f=serif(31,640)
for j in range(2):
    y=232
    for k in range(3):
        words=cols[j*3+k].split()
        while words and y<1204:
            line=words.pop(0)
            while words and pen.textlength(line+' '+words[0],font=f)<370:line+=' '+words.pop(0)
            pen.text((118+402*j,y),line,font=f,fill=239)
            y+=34
        y+=14
for i in range(6):
    for j in range(3):
        theta=20*(j*6+i)*math.pi/180
        st=f'{round(math.degrees(theta)):3}°   {math.cos(theta): .4f}   {math.sin(theta): .4f}'
        pen.text((1024+152+j*247,1009+34*i),st,font=serif(27,610),fill=244)
pageTex=loadtex(pages,True)
pageTex.use(4)
