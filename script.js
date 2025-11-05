
/* Behavior:
 - Flowers animate in automatically (CSS keyframes with small stagger).
 - The first time user clicks anywhere in the container, audio plays from start and the message appears.
 - This handles browser autoplay policies by requiring a user gesture.
*/
document.addEventListener('DOMContentLoaded', function(){
  const container = document.querySelector('.container');
  const message = document.getElementById('message');
  const song = document.getElementById('song');
  let revealed = false;

  // Insert inner center elements for visuals
  document.querySelectorAll('.flower').forEach(f => {
    const c = document.createElement('div');
    c.className = 'center';
    f.appendChild(c);
  });

  // On first click anywhere in container show message and play audio from start
  container.addEventListener('click', function handler(e){
    if(revealed) return;
    revealed = true;
    // Ensure audio starts at 0
    try{
      song.currentTime = 0;
    }catch(e){ /* ignore */ }
    song.play().catch(err => {
      // If play is blocked, silently fail - user can tap the hidden button
      console.warn('Playback blocked:', err);
    });
    // show message
    message.classList.add('visible');
    // Remove this handler (only first click matters)
    container.removeEventListener('click', handler);
  });

  // Also allow keyboard Enter to reveal (accessibility)
  container.addEventListener('keydown', function(e){
    if((e.key === 'Enter' || e.key === ' ') && !revealed){
      container.click();
    }
  });
});
