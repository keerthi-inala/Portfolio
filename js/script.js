
// Copy email helper
function copyEmail(email){
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(email).then(function(){
      alert('Email copied to clipboard');
    }, function(){
      alert('Could not copy email');
    });
  } else {
    // Fallback for older browsers
    var temp = document.createElement('input');
    temp.value = email;
    document.body.appendChild(temp);
    temp.select();
    try {
      document.execCommand('copy');
      alert('Email copied to clipboard');
    } catch (err) {
      alert('Could not copy email');
    }
    document.body.removeChild(temp);
  }
}

// Grid-only view: no slider/toggle logic required

// Initialize tilt on images with data-tilt
$(function(){
  if ($ && $.fn && $.fn.tilt) {
    $('[data-tilt]').tilt({maxTilt: 5, glare: true, maxGlare: 0.2});
  }
});