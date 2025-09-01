   const ctx = document.getElementById('lineChart').getContext('2d');
    new Chart(ctx, {
      type: 'line',
      data: {
        labels: ['Jun', 'Jul', 'Aug', 'Sep', 'Oct'],
        datasets: [
          {
            label: 'Account Balance',
            data: [40, 70, 20, 75, 50], // Green line values
            borderColor: 'limegreen',
            backgroundColor: 'limegreen',
            tension: 0.4,
            borderWidth: 3,
            fill: false
          },
          {
            label: 'Equity',
            data: [20, 40, 80, 60, 90], // Red line values
            borderColor: 'red',
            backgroundColor: 'red',
            tension: 0.4,
            borderWidth: 3,
            fill: false
          }
        ]
      },
      options: {
        responsive: true,
        plugins: {
          legend: {
            labels: {
              color: '#fff'
            }
          }
        },
        scales: {
          x: {
            ticks: { color: '#fff' },
            grid: { color: '#444' }
          },
          y: {
            min: 0,
            max: 100,
            ticks: { color: '#fff' },
            grid: { color: '#444' }
          }
        }
      }
    });

    
    // Function to create circular charts
    function createCircularChart(id, value, color) {
      new Chart(document.getElementById(id), {
        type: 'doughnut',
        data: {
          labels: ['Progress','Remaining'],
          datasets: [{
            data: [value, 100 - value],
            backgroundColor: [color, '#444'],
            borderWidth: 0
          }]
        },
        options: {
          cutout: '70%',
          plugins: { legend: { display: false } }
        }
      });
    }

    createCircularChart("drawdownChart", 25, "#ff9800");
    createCircularChart("goalChart", 11, "#2196f3");
    createCircularChart("daysChart", 23, "#9c27b0"); // 7/30 = 23%