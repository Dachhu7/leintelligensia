document.addEventListener('DOMContentLoaded', () => {
  const forms = document.querySelectorAll('form');
  
  forms.forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const submitBtn = form.querySelector('button[type="submit"], input[type="submit"]');
      if (submitBtn) {
        const originalText = submitBtn.textContent || submitBtn.value;
        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending...';
        
        setTimeout(() => {
          const successMsg = document.createElement('div');
          successMsg.className = 'form-success';
          successMsg.textContent = 'Thank you! Your message has been sent successfully. We will get back to you shortly.';
          successMsg.style.cssText = 'background: #d4edda; color: #155724; padding: 16px 20px; border-radius: 8px; margin-top: 16px; font-size: 0.9rem;';
          
          const existing = form.querySelector('.form-success');
          if (existing) existing.remove();
          
          form.appendChild(successMsg);
          form.reset();
          
          submitBtn.disabled = false;
          submitBtn.textContent = originalText;

          setTimeout(() => {
            if (successMsg.parentNode) successMsg.remove();
          }, 5000);
        }, 1500);
      }
    });
  });
});
