-- Studio exercises. The host prepends mode, speed, gravity, skin and map.
local g = love.graphics
local floor,abs,min,max = math.floor,math.abs,math.min,math.max
local function clamp(n,a,b) return min(b,max(a,n)) end
local x,y,vx,vy,tick,score,phase,paused,boxes,step
local world,orb,floorBody,contacts,selected,grid,turn,hp
local trail,events,beep
local palette={{0.21,0.90,0.78},{1,0.68,0.20},{1,0.42,0.57}}
local function cue()
  events=events+1
  if beep then beep:stop() beep:play() end
end
local function reset()
  x,y,vx,vy=50,110,speed,0
  tick,score,phase,paused,step,events=0,0,"ready",false,false,0
  hp,turn,selected=100,1,nil
  trail,grid={},{}
  for i=0,23 do grid[i]=map[i] and 1 or 0 end
  if mode==6 then
    contacts=0
    world=love.physics.newWorld(0,gravity,true)
    orb=love.physics.newBody(world,36,161,"dynamic")
    local f=love.physics.newFixture(orb,love.physics.newCircleShape(10),1)
    f:setRestitution(0.48)
    floorBody=love.physics.newBody(world,200,215,"static")
    love.physics.newFixture(floorBody,love.physics.newRectangleShape(400,12))
    world:setCallbacks(function() contacts=contacts+1 end)
    x,y=orb:getPosition()
  elseif mode==4 then x,y=24,186
  elseif mode==5 or mode==3 then x,y=0,0
  elseif mode==2 then x,y=200,154 vy=-speed
  elseif mode==0 then x=132 vy=speed*0.6 end
end
function love.load()
  love.window.setMode(400,240)
  local major,minor,patch=love.getVersion()
  print("ENGINE "..major.."."..minor.."."..patch)
  love.keyboard.setKeyRepeat(true)
  g.setDefaultFilter("nearest","nearest")
  boxes=false
  if love.sound and love.audio then
    local data=love.sound.newSoundData(640,8000,16,1)
    for i=0,639 do data:setSample(i,0.12*math.sin(i*0.44)*(1-i/640)) end
    beep=love.audio.newSource(data,"static")
  end
  reset()
end
local function swap()
  local index=y*8+x
  if selected==nil then selected=index return end
  if abs(floor(selected/8)-y)+abs(selected%8-x)==1 then
    grid[selected],grid[index]=grid[index],grid[selected]
    local cleared={}
    for i=0,23 do
      for _,d in ipairs({1,8}) do
        if (d==1 and i%8<=5 or d==8 and i<8) and grid[i]==1 and grid[i+d]==1 and grid[i+2*d]==1 then
          cleared[i],cleared[i+d],cleared[i+2*d]=true,true,true
        end
      end
    end
    if next(cleared) then
      for i in pairs(cleared) do grid[i]=0 score=score+1 end
      cue()
    else grid[selected],grid[index]=grid[index],grid[selected] end
  end
  selected=nil
end
local function action(k)
  if k=="escape" then love.event.quit() return end
  if k=="r" then reset() return end
  if k=="h" then boxes=not boxes return end
  if k=="p" then paused=not paused return end
  if k=="n" then paused=true step=true return end
  if paused then return end
  if phase=="ready" then
    if k~="space" then return end
    phase="play" selected=nil
    if mode==6 then orb:setLinearVelocity(speed*1.5,-math.sqrt(gravity*205)) end
    return
  end
  if phase~="play" then return end
  local dx=k=="left" and -1 or k=="right" and 1 or 0
  local dy=k=="up" and -1 or k=="down" and 1 or 0
  if mode==0 then turn=clamp(turn+dy*22,0,150)
  elseif mode==1 and k=="space" then vy=-math.sqrt(gravity*90)
  elseif mode==2 then turn=clamp(turn+dx*24,-160,160)
  elseif mode==3 or mode==5 then
    local nx,ny=clamp(x+dx,0,7),clamp(y+dy,0,2)
    if mode==3 or grid[ny*8+nx]==0 then x,y=nx,ny end
    if mode==5 then
      if x==4 and y==1 then score=1 end
      if score==1 and x==7 and y==0 then phase="clear" cue() end
    elseif k=="space" then swap() end
  elseif mode==4 then
    x=clamp(x+dx*14,10,390)
    if (k=="space" or dy<0) and y>=186 then vy=-math.sqrt(gravity*152) end
  elseif mode==6 and k=="space" and contacts==0 and score==0 then
    local ax,ay=orb:getLinearVelocity()
    orb:setLinearVelocity(ax,ay-60) score=1 cue()
  elseif mode==7 then
    if dx~=0 then turn=3-turn end
    if k=="space" then
      if turn==2 and hp<=25 then phase="recruited" cue()
      elseif turn==1 then hp=max(0,hp-25) score=score+1 cue() if hp==0 then phase="depleted" end end
    end
  end
end
function love.keypressed(k,_,repeated)
  if not repeated or k=="left" or k=="right" or k=="up" or k=="down" then action(k) end
end
function love.mousepressed(mx,my)
  if mode==3 and phase=="play" and mx>=32 and mx<368 and my>=54 and my<180 then
    x,y=floor((mx-32)/42),floor((my-54)/42)
  end
  action("space")
end
local function simulate(dt)
  tick=tick+1
  if mode==0 or mode==2 then
    x,y=x+vx*dt,y+vy*dt
    if y<36 then y=36 vy=abs(vy) end
    if x>389 then x=389 vx=-abs(vx) end
    if mode==0 then
      if y>213 then vy=-abs(vy) end
      if x<=33 and x>=27 and vx<0 and abs(y-60-turn)<30 then vx=abs(vx) score=score+1 cue() end
      if x<6 then phase="miss" end
    else
      if x<10 then vx=abs(vx) end
      if y>=190 and y<=197 and vy>0 and abs(x-200-turn)<42 then vy=-abs(vy) cue() end
      for i=0,23 do
        if grid[i]==1 and abs(x-39-i%8*46)<23 and abs(y-51-floor(i/8)*24)<13 then
          grid[i]=0 score=score+1 vy=-vy cue() break
        end
      end
      local remaining=false
      for i=0,23 do if grid[i]==1 then remaining=true break end end
      if not remaining then phase="clear" elseif y>220 then phase="miss" end
    end
  elseif mode==1 then
    vy=vy+gravity*dt y=y+vy*dt
    local offset=tick*speed*dt
    local gate=390-offset%390
    local centre=105+25*math.sin(floor(offset/390)*7)
    if y<34 or y>212 or abs(x-gate)<18 and abs(y-centre)>44 then phase="miss" end
    local passed=floor((offset+x-20)/390)
    if passed>score then score=passed cue() end
  elseif mode==4 then
    vy=vy+gravity*dt y=min(186,y+vy*dt)
    if y==186 then vy=0 end
    if abs(x-185)<22 and y>155 then phase="miss" elseif x>360 then phase="clear" cue() end
  elseif mode==6 then
    world:update(dt) x,y=orb:getPosition()
    if x>392 or y>240 then phase="end" end
  end
  if mode~=3 and mode~=5 and mode~=7 and tick%4==0 then
    table.insert(trail,{x,y}) if #trail>15 then table.remove(trail,1) end
  end
end
local accumulator=0
local last=""
function love.update(dt)
  if phase=="play" then
    if step then simulate(1/60) step=false
    elseif not paused then
      accumulator=accumulator+min(dt,0.1)
      while accumulator>=1/60 and phase=="play" do simulate(1/60) accumulator=accumulator-1/60 end
    end
  end
  local s=table.concat({paused and "paused" or phase,tick,floor(x),floor(y),score,events,mode==6 and contacts or hp}," ")
  if s~=last and (tick%6==0 or paused or phase~="play") then print("FRAME "..s) last=s end
end
local function colour(i) g.setColor(unpack(palette[i%3+1])) end
local function rect(a,b,w,h) g.rectangle("fill",a,b,w,h,3,3) end
local function marker(a,b)
  colour(skin) rect(a-9,b-8,18,16)
  g.setColor(0.08,0.14,0.25) rect(a-6,b-5,12,6)
  g.setColor(1,1,1) rect(a-3,b-4,2,3) rect(a+2,b-4,2,3)
  if boxes then g.setColor(1,0.34,0.3) g.rectangle("line",a-10,b-10,20,20) end
end
function love.draw()
  g.clear(0.055,0.096,0.2)
  for i=1,28 do
    g.setColor(0.24,0.36,0.51)
    rect((i*43-(still and 0 or tick/10))%400,32+(i*71)%176,2,2)
  end
  g.setColor(0.1,0.22,0.35) rect(0,209,400,31)
  colour(1)
  if mode==0 then rect(18,36+turn,10,48)
  elseif mode==1 then
    local offset=tick*speed/60
    local gate=390-offset%390
    local centre=105+25*math.sin(floor(offset/390)*7)
    rect(gate-9,28,18,centre-81) rect(gate-9,centre+53,18,176-centre)
  elseif mode==2 then
    rect(165+turn,197,70,8)
    for i=0,23 do if grid[i]==1 then colour(i) rect(20+i%8*46,43+floor(i/8)*24,38,16) end end
  elseif mode==3 or mode==5 then
    for i=0,23 do
      local a,b=32+i%8*42,54+floor(i/8)*42
      g.setColor(0.17,0.25,0.4)
      if grid[i]==1 then colour(skin) end
      rect(a,b,38,38)
      if selected==i then g.setColor(1,1,1) g.circle("fill",a+19,b+19,5) end
    end
    colour(1)
    g.rectangle("line",31+x*42,53+y*42,40,40)
    if mode==5 then
      if score==0 then g.circle("fill",219,115,7) end
      colour(2) rect(337,62,12,22)
      marker(51+x*42,73+y*42)
    end
  elseif mode==4 then
    rect(170,164,30,45) colour(0) rect(360,120,5,89) rect(362,120,27,16)
  elseif mode==7 then
    marker(90,108) colour(1) rect(180,68,150,13)
    colour(2) rect(180,68,1.5*hp,13)
    g.setColor(1,1,1)
    g.print("Energy "..hp.."%",180,94)
    g.print(turn==1 and "> Pulse     Recruit" or "  Pulse   > Recruit",135,154)
  end
  if mode~=3 and mode~=5 and mode~=7 then
    for i,v in ipairs(still and {} or trail) do g.setColor(1,1,1,i/24) g.circle("fill",v[1],v[2],2) end
    marker(x,y)
    if boxes and mode==6 then
      g.circle("line",x,y,10)
      g.line(0,209,400,209)
      g.print("Contacts "..contacts,270,26)
    end
  end
  g.setColor(1,1,1)
  g.print("FRAME "..tick.."    SCORE "..score.."    CUES "..events,10,7)
  g.printf(paused and "Paused  /  N to step" or phase=="ready" and "Space to start" or phase=="play" and "P pause   H bounds   R reset" or phase.."   R to reset",0,219,400,"center")
end
