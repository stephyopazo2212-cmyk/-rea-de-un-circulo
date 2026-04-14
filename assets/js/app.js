//Area del circulo 
const d = Number(prompt("Ingresa el diametro(cm):")) ; 
  const r= d / 2;
   const area = Math.PI * Math.pow(r,2);
   const resultado= area.toFixed(2)


console.log ("Área:", resultado, "cm²");
  alert('Área: ${resultado} cm²');
  document.getElementById("resultado").textContent=`Área:${resultado}cm²`;
  
   