import * as T from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js'
const r=new T.WebGLRenderer({alpha:true,antialias:true})
const scene=new T.Scene(),cam=new T.OrthographicCamera(-1,1,1,-1,.01,30)
cam.position.z=5
const pm=new T.PMREMGenerator(r),room=new RoomEnvironment()
scene.environment=pm.fromScene(room).texture
room.dispose();pm.dispose()
scene.environmentIntensity=.67
for(const [x,y,z,p] of [[3,5,4,1.05],[-3,2,-3,.72]]){
 const light=new T.DirectionalLight(0xfff3e5,p)
 light.position.set(x,y,z);scene.add(light)
}
const pivot=new T.Group()
scene.add(pivot)
let version=0,velocity=0,frame,point
function release(obj){
 obj.traverse(m=>{if(m.isMesh){m.geometry.dispose();for(const v of Object.values(m.material))if(v?.isTexture)v.dispose();m.material.dispose()}})
}
export function close(){
 version++;cancelAnimationFrame(frame);point=null;velocity=0
 release(pivot);pivot.clear();r.domElement.remove()
}
function draw(){r.render(scene,cam)}
function spin(){
 pivot.rotation.y+=velocity;velocity*=.94;draw()
 if(Math.abs(velocity)>.001)frame=requestAnimationFrame(spin)
}
const el=r.domElement
el.onpointerdown=e=>{
 cancelAnimationFrame(frame);velocity=0;el.setPointerCapture(e.pointerId);point=e
}
el.onpointermove=e=>{
 if(!point||e.pointerId!==point.pointerId)return
 velocity=T.MathUtils.clamp((e.clientX-point.clientX)*.014,-.14,.14)
 pivot.rotation.y+=(e.clientX-point.clientX)*.014
 pivot.rotation.x+=(e.clientY-point.clientY)*.014
 point=e;draw()
}
el.onlostpointercapture=()=>{if(point){point=null;spin()}}
el.onkeydown=e=>{
 if(!e.key.startsWith('Arrow'))return
 e.preventDefault()
 pivot.rotation['ArrowLeft ArrowRight'.includes(e.key)?'y':'x']+=['ArrowLeft','ArrowUp'].includes(e.key)?-.25:.25;draw()
}
export async function show(host,name,kind,bake=false){
 close()
 const token=version
 const obj=(await new GLTFLoader().loadAsync('./models/'+name+'.glb')).scene
 if(token!==version){release(obj);return}
 const bounds=new T.Box3().setFromObject(obj),size=bounds.getSize(new T.Vector3())
 obj.position.sub(bounds.getCenter(new T.Vector3()))
 obj.rotation.x=0
 pivot.add(obj);pivot.rotation.set(kind===0?.86:kind===1?.48:0,0,0,'YXZ')
 const aspect=bake?(kind===2?1:2.5):host.clientWidth/host.clientHeight
 const span=Math.max(size.x/aspect,size.y,kind===1?size.z*.64:0)*1.07
 const h=bake?span:Math.max(size.length(),size.length()/aspect)*1.05
 Object.assign(cam,{left:-aspect*h/2,right:aspect*h/2,top:h/2,bottom:-h/2});cam.updateProjectionMatrix()
 const height=bake?240:Math.min(960,host.clientHeight*Math.min(devicePixelRatio,2))
 r.setSize(Math.round(height*aspect),height,false)
 el.tabIndex=0;el.setAttribute('aria-label','Drag or use arrow keys to rotate')
 host.replaceChildren(el);draw()
 if(bake){
 const card=el.toDataURL()
 scene.overrideMaterial=new T.MeshBasicMaterial({color:0x080c12})
 draw();const shadow=el.toDataURL();scene.overrideMaterial.dispose();scene.overrideMaterial=null
 return [card,shadow]
 }
 el.focus({preventScroll:true})
}
