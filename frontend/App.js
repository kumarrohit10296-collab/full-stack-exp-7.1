import {useEffect,useState} from "react"
import axios from "axios"
function App(){
  const [msg,setMsg]=useState("")
  useEffect(()=>{
     axios.get("http://localhost:3000/api/message").then(r=>setMsg(r.data.msg))
  },[])
  return <h1>{msg}</h1>
}
export default App
