/* ==========================================================================
   FIXMASTER HOME APPLIANCE REPAIR - TECHNICIAN TRACKING JS
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // 1. ETA Live Countdown Timer Simulation
  let remainingSeconds = 14 * 60 + 32; // 14 mins 32 secs
  const timerElement = document.getElementById('trackingEtaTimer');

  if (timerElement) {
    setInterval(() => {
      if (remainingSeconds > 0) {
        remainingSeconds--;
        const mins = Math.floor(remainingSeconds / 60);
        const secs = remainingSeconds % 60;
        timerElement.innerText = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
      }
    }, 1000);
  }

  // 2. Animated Service Van Marker Position
  const vanMarker = document.getElementById('simulatedVanMarker');
  if (vanMarker) {
    let position = 10; // percent
    setInterval(() => {
      position = (position + 0.15) % 85;
      vanMarker.style.left = `${position}%`;
      vanMarker.style.top = `${40 + Math.sin(position / 10) * 15}%`;
    }, 100);
  }

  // 3. OTP Verification Modal Demo
  const showOtpBtn = document.getElementById('btnShowOtp');
  if (showOtpBtn) {
    showOtpBtn.addEventListener('click', () => {
      const generatedOtp = Math.floor(100000 + Math.random() * 900000);
      alert(`Your Secure Service Access Code (OTP) for Engineer Verification is: ${generatedOtp}`);
    });
  }

  // 4. Status Step Simulator Button
  const statusSteps = document.querySelectorAll('.tracking-step-item');
  let currentStep = 2;

  if (statusSteps.length > 0) {
    setInterval(() => {
      statusSteps.forEach((step, idx) => {
        const card = step.querySelector('.tracking-step-card');
        if (idx < currentStep) {
          step.classList.add('completed');
          step.classList.remove('active');
          if (card) {
            card.classList.remove('active', 'pending');
          }
        } else if (idx === currentStep) {
          step.classList.remove('completed');
          step.classList.add('active');
          if (card) {
            card.classList.add('active');
            card.classList.remove('pending');
          }
        } else {
          step.classList.remove('completed', 'active');
          if (card) {
            card.classList.remove('active');
            card.classList.add('pending');
          }
        }
      });
      currentStep = (currentStep + 1) % statusSteps.length;
    }, 12000);
  }
});
