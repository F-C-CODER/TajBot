async function askQuestion(){
 const question=document.getElementById("question").value;
 const res=await fetch("/ask",{
  method:"POST",
  headers:{"Content-Type":"application/json"},
  body:JSON.stringify({question})
 });
 const data=await res.json();
 document.getElementById("chatBox").innerText=data.answer;
 speechSynthesis.speak(new SpeechSynthesisUtterance(data.answer));
}

function startListening(){
 const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
 const rec=new SR();
 rec.start();
 rec.onresult=(e)=>{
   document.getElementById("question").value=e.results[0][0].transcript;
   askQuestion();
 };
}