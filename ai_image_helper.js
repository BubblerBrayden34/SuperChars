window.SC_JS = {
  generateImage: function(prompt) {
    // For demo: just draw the prompt on the canvas
    const canvas = document.getElementById('canvas');
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0,0,canvas.width,canvas.height);
    ctx.fillStyle = "#222";
    ctx.fillRect(0,0,canvas.width,canvas.height);
    ctx.fillStyle = "#0f0";
    ctx.font = "16px monospace";
    ctx.fillText("AI image for:", 10, 40);
    ctx.fillText(prompt, 10, 70);

    // For real AI: Use fetch to a model API or call a TF.js/ONNX.js model here.
    // Then draw the result image on the canvas.
  }
};