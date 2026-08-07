/* ==========================================================================
   FIXMASTER HOME APPLIANCE REPAIR - CUSTOMER DASHBOARD JS
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Dashboard Tab Switching (Fixed Sidebar & Mobile Drawer)
  const tabBtns = document.querySelectorAll('.dash-nav-btn[data-tab]');
  const tabPanes = document.querySelectorAll('.dash-tab-pane');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = btn.getAttribute('data-tab');

      // Sync active state across all buttons matching targetId
      tabBtns.forEach(b => {
        if (b.getAttribute('data-tab') === targetId) {
          b.classList.add('active');
        } else {
          b.classList.remove('active');
        }
      });

      tabPanes.forEach(p => p.classList.remove('active'));

      const targetPane = document.getElementById(targetId);
      if (targetPane) {
        targetPane.classList.add('active');
      }

      // Close mobile drawer overlay if active
      const drawerOverlay = document.getElementById('mobileDrawerOverlay');
      if (drawerOverlay && drawerOverlay.classList.contains('active')) {
        drawerOverlay.classList.remove('active');
        document.body.style.overflow = 'auto';
      }
    });
  });

  // 2. SVG Health Metric Charts
  const chartCanvas = document.getElementById('applianceHealthChart');
  if (chartCanvas && chartCanvas.getContext) {
    const ctx = chartCanvas.getContext('2d');
    chartCanvas.width = chartCanvas.parentElement.clientWidth;
    chartCanvas.height = 200;

    const width = chartCanvas.width;
    const height = chartCanvas.height;

    // Draw Smooth Wave Line Chart
    ctx.clearRect(0, 0, width, height);

    // Gradient fill
    const gradient = ctx.createLinearGradient(0, 0, 0, height);
    gradient.addColorStop(0, 'rgba(93, 140, 99, 0.4)');
    gradient.addColorStop(1, 'rgba(93, 140, 99, 0.0)');

    ctx.beginPath();
    ctx.moveTo(0, height * 0.7);
    ctx.bezierCurveTo(width * 0.2, height * 0.3, width * 0.4, height * 0.8, width * 0.6, height * 0.4);
    ctx.bezierCurveTo(width * 0.8, height * 0.1, width * 0.9, height * 0.5, width, height * 0.2);
    
    ctx.lineTo(width, height);
    ctx.lineTo(0, height);
    ctx.closePath();
    ctx.fillStyle = gradient;
    ctx.fill();

    // Line stroke
    ctx.beginPath();
    ctx.moveTo(0, height * 0.7);
    ctx.bezierCurveTo(width * 0.2, height * 0.3, width * 0.4, height * 0.8, width * 0.6, height * 0.4);
    ctx.bezierCurveTo(width * 0.8, height * 0.1, width * 0.9, height * 0.5, width, height * 0.2);
    ctx.strokeStyle = '#5D8C63';
    ctx.lineWidth = 3;
    ctx.stroke();
  }

  // 3. Quick Booking Modal Trigger Demo
  const quickBookBtns = document.querySelectorAll('.btn-trigger-book');
  quickBookBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      alert('Demo Mode: Service Request initiated! In live production, your request connects instantly to certified technicians.');
    });
  });
});
