 function showTab(tabId, element) {
      document.querySelectorAll('.cardContainer').forEach(tab => {
        tab.classList.remove('show');
      });
      const activeTab = document.getElementById(tabId);
      activeTab.classList.add('show');

      document.querySelectorAll('.tabButton').forEach(btn => {
        btn.classList.remove('active');
      });
      element.classList.add('active');
    }

    function loadMore(button) {
      const extra = button.parentElement.querySelector('.extraCards');
      if (extra.style.display === "none") {
        extra.style.display = "grid";
        button.innerText = "Less ↑";
      } else {
        extra.style.display = "none";
        button.innerText = "More ↓";
      }
    }