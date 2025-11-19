const events = {
      "2025-01-01": "🎉 New Year's Day",
      "2025-07-04": "🇺🇸 Independence Day",
      "2025-12-25": "🎄 Christmas Day"
    };

    function updateTimeAndDate() {
      const now = new Date();
      const time = now.toLocaleTimeString();
      const date = now.toDateString();
      document.getElementById('time').textContent = time;
      document.getElementById('date').textContent = date;

      const today = now.toISOString().split('T')[0];
      const calendar = document.getElementById('calendar');
      calendar.value = today;

      highlightEventDay(calendar);
      updateEvent(today);
    }

    function updateEvent(date) {
      const eventOutput = document.getElementById('event-output');
      if (events[date]) {
        eventOutput.innerHTML = `<div class='alert alert-info'>Event: ${events[date]}</div>`;
      } else {
        eventOutput.innerHTML = `<div class='text-muted'>No events for this date.</div>`;
      }
    }

    function highlightEventDay(input) {
      const eventDates = Object.keys(events);
      if (eventDates.includes(input.value)) {
        input.classList.add('highlight-event');
      } else {
        input.classList.remove('highlight-event');
      }
    }

    setInterval(updateTimeAndDate, 1000);
    updateTimeAndDate();

    document.getElementById('toggleDarkMode').addEventListener('click', function () {
      document.body.classList.toggle('dark-mode');
    });

    document.getElementById('calendar').addEventListener('change', function (e) {
      const selected = e.target.value;
      document.getElementById('selected-date-msg').textContent = 'You selected: ' + new Date(selected).toDateString();
      updateEvent(selected);
      highlightEventDay(e.target);
    });