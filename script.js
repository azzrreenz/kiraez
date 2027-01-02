
// KIRAEZ - Percentage Calculator

const percentageCard = document.querySelector('[data-tool="percentage"]');

if (percentageCard) {
  percentageCard.innerHTML = `
    <div class="tool-icon">%</div>
    <h3>Percentage Calculator</h3>
    <p>Calculate a percentage of any number.</p>

    <div class="calculator">
      <label for="percentage">Percentage (%)</label>
      <input
        type="number"
        id="percentage"
        placeholder="Example: 20"
        step="any"
      >

      <label for="baseNumber">Number</label>
      <input
        type="number"
        id="baseNumber"
        placeholder="Example: 150"
        step="any"
      >

      <button id="calculateBtn" type="button">
        Calculate
      </button>

      <div id="result" aria-live="polite">
        Your result will appear here.
      </div>
        </div>

    
`;

  const percentageInput = document.getElementById("percentage");
  const numberInput = document.getElementById("baseNumber");
  const calculateBtn = document.getElementById("calculateBtn");
  const result = document.getElementById("result");

  calculateBtn.addEventListener("click", function () {
    const percentage = Number(percentageInput.value);
    const number = Number(numberInput.value);

    if (
      percentageInput.value.trim() === "" ||
      numberInput.value.trim() === ""
    ) {
      result.textContent = "Please enter both values.";
      return;
    }

    const answer = (percentage / 100) * number;

    result.textContent = `${percentage}% of ${number} = ${Number(answer.toFixed(8))}`;
  });
}

// KIRAEZ - Discount Calculator

const discountCard = document.querySelector('[data-tool="discount"]');

if (discountCard) {
  discountCard.innerHTML = `
    <div class="tool-icon">🏷️</div>
    <h3>Discount Calculator</h3>
    <p>Calculate your savings and final price.</p>

    <div class="calculator">
      <label for="originalPrice">Original Price</label>
      <input
        type="number"
        id="originalPrice"
        placeholder="Example: 200"
        min="0"
        step="any"
      >

      <label for="discountPercentage">Discount (%)</label>
      <input
        type="number"
        id="discountPercentage"
        placeholder="Example: 15"
        min="0"
        max="100"
        step="any"
      >

      <button id="discountBtn" type="button">
        Calculate Discount
      </button>

      <div id="discountResult" aria-live="polite">
        Your result will appear here.
      </div>
    </div>
  `;

  const priceInput = document.getElementById("originalPrice");
  const discountInput = document.getElementById("discountPercentage");
  const discountBtn = document.getElementById("discountBtn");
  const discountResult = document.getElementById("discountResult");

  discountBtn.addEventListener("click", function () {
    const price = Number(priceInput.value);
    const discount = Number(discountInput.value);

    if (
      priceInput.value.trim() === "" ||
      discountInput.value.trim() === ""
    ) {
      discountResult.textContent = "Please enter both values.";
      return;
    }

    if (price < 0 || discount < 0 || discount > 100) {
      discountResult.textContent =
        "Price must be positive and discount must be between 0% and 100%.";
      return;
    }

    const savings = price * (discount / 100);
    const finalPrice = price - savings;

    discountResult.innerHTML = `
      <div>Original Price: ${price.toFixed(2)}</div>
      <div>You Save: ${savings.toFixed(2)}</div>
      <strong>Final Price: ${finalPrice.toFixed(2)}</strong>
    `;
  });
}

// KIRAEZ - Age Calculator

const ageCard = document.querySelector('[data-tool="age"]');

if (ageCard) {
  ageCard.innerHTML = `
    <div class="tool-icon">▦</div>
    <h3>Age Calculator</h3>
    <p>Calculate your exact age in years, months and days.</p>

    <div class="calculator">
      <label for="birthDate">Date of Birth</label>
      <input type="date" id="birthDate">

      <button id="ageBtn" type="button">
        Calculate Age
      </button>

      <div id="ageResult" aria-live="polite">
        Your age will appear here.
      </div>
    </div>
  `;

  const birthDateInput = document.getElementById("birthDate");
  const ageBtn = document.getElementById("ageBtn");
  const ageResult = document.getElementById("ageResult");

  ageBtn.addEventListener("click", function () {
    if (!birthDateInput.value) {
      ageResult.textContent = "Please select your date of birth.";
      return;
    }

    const [year, month, day] = birthDateInput.value
      .split("-")
      .map(Number);

    const birthDate = new Date(year, month - 1, day);
    const today = new Date();

    // Validate the selected date
    if (
      birthDate.getFullYear() !== year ||
      birthDate.getMonth() !== month - 1 ||
      birthDate.getDate() !== day
    ) {
      ageResult.textContent = "Please enter a valid date.";
      return;
    }

    // Remove time for accurate date comparison
    today.setHours(0, 0, 0, 0);

    if (birthDate > today) {
      ageResult.textContent = "Date of birth cannot be in the future.";
      return;
    }

    let years = today.getFullYear() - year;
    let months = today.getMonth() - (month - 1);
    let days = today.getDate() - day;

    if (days < 0) {
      months--;

      const previousMonthDays = new Date(
        today.getFullYear(),
        today.getMonth(),
        0
      ).getDate();

      days += previousMonthDays;
    }

    if (months < 0) {
      years--;
      months += 12;
    }

    ageResult.innerHTML = `
      <div>Your Age</div>
      <strong class="age-number">${years} Years</strong>
      <div>${months} Months, ${days} Days</div>
    `;
  });
}

// KIRAEZ - Date Difference Calculator

const dateCard = document.querySelector('[data-tool="date-difference"]');

if (dateCard) {
  dateCard.innerHTML = `
    <div class="tool-icon">▣</div>
    <h3>Date Difference</h3>
    <p>Calculate the time between two dates.</p>

    <div class="calculator">
      <label for="startDate">Start Date</label>
      <input type="date" id="startDate">

      <label for="endDate">End Date</label>
      <input type="date" id="endDate">

      <button id="dateBtn" type="button">
        Calculate Difference
      </button>

      <div id="dateResult" aria-live="polite">
        Your result will appear here.
      </div>
    </div>
  `;

  const startInput = document.getElementById("startDate");
  const endInput = document.getElementById("endDate");
  const dateBtn = document.getElementById("dateBtn");
  const dateResult = document.getElementById("dateResult");

  function parseDate(value) {
    const [year, month, day] = value.split("-").map(Number);
    return new Date(Date.UTC(year, month - 1, day));
  }

  function addMonths(date, months) {
    const year = date.getUTCFullYear();
    const month = date.getUTCMonth() + months;
    const day = date.getUTCDate();

    const target = new Date(Date.UTC(year, month, 1));
    const lastDay = new Date(Date.UTC(
      target.getUTCFullYear(),
      target.getUTCMonth() + 1,
      0
    )).getUTCDate();

    target.setUTCDate(Math.min(day, lastDay));
    return target;
  }

  dateBtn.addEventListener("click", function () {
    if (!startInput.value || !endInput.value) {
      dateResult.textContent = "Please select both dates.";
      return;
    }

    const start = parseDate(startInput.value);
    const end = parseDate(endInput.value);

    if (end < start) {
      dateResult.textContent =
        "End Date must be on or after Start Date.";
      return;
    }

    const millisecondsPerDay = 86400000;
    const totalDays = (end - start) / millisecondsPerDay;

    let years = end.getUTCFullYear() - start.getUTCFullYear();
    let anchor = addMonths(start, years * 12);

    if (anchor > end) {
      years--;
      anchor = addMonths(start, years * 12);
    }

    let months =
      (end.getUTCFullYear() - anchor.getUTCFullYear()) * 12 +
      end.getUTCMonth() - anchor.getUTCMonth();

    let monthAnchor = addMonths(anchor, months);

    if (monthAnchor > end) {
      months--;
      monthAnchor = addMonths(anchor, months);
    }

    const days = (end - monthAnchor) / millisecondsPerDay;

    dateResult.innerHTML = `
      <strong class="date-total">${totalDays} Days</strong>
      <div>${years} Years, ${months} Months, ${days} Days</div>
      <small>Start date is not included.</small>
    `;
  });
}



 // KIRAEZ - Date Calculator

const dateCalculatorCard = document.querySelector(
  '[data-tool="date-calculator"]'
);

if (dateCalculatorCard) {
  dateCalculatorCard.innerHTML = `
    <div class="tool-icon">📅</div>
    <h3>Date Calculator</h3>
    <p>Add or subtract days, weeks, months and years from a date.</p>

    <div class="calculator">
      <label for="calcStartDate">Start Date</label>
      <input type="date" id="calcStartDate">

      <label for="dateOperation">Operation</label>
      <select id="dateOperation">
        <option value="add">Add (+)</option>
        <option value="subtract">Subtract (-)</option>
      </select>

      <label for="dateAmount">Amount</label>
      <input type="number" id="dateAmount" min="0" step="1"
        placeholder="Enter amount">

      <label for="dateUnit">Unit</label>
      <select id="dateUnit">
        <option value="days">Days</option>
        <option value="weeks">Weeks</option>
        <option value="months">Months</option>
        <option value="years">Years</option>
      </select>

      <button id="calculateDateBtn" type="button">
        Calculate Date
      </button>

      <button id="clearDateCalculatorBtn" type="button">
        Clear
      </button>

      <div id="dateCalculatorResult" aria-live="polite">
  <strong class="date-placeholder">
    Your result will appear here.
  </strong>
</div>
    </div>
  `;

  const calcStartDate = document.getElementById("calcStartDate");
  const dateOperation = document.getElementById("dateOperation");
  const dateAmount = document.getElementById("dateAmount");
  const dateUnit = document.getElementById("dateUnit");
  const calculateDateBtn = document.getElementById("calculateDateBtn");
  const clearDateCalculatorBtn = document.getElementById(
    "clearDateCalculatorBtn"
  );
  const dateCalculatorResult = document.getElementById(
    "dateCalculatorResult"
  );

  function parseCalculatorDate(value) {
    const [year, month, day] = value.split("-").map(Number);
    return new Date(Date.UTC(year, month - 1, day));
  }

  function formatCalculatorDate(date) {
    return date.toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "long",
      year: "numeric",
      timeZone: "UTC"
    });
  }

  function changeCalculatorMonths(date, amount) {
    const result = new Date(date);
    const originalDay = result.getUTCDate();

    result.setUTCDate(1);
    result.setUTCMonth(result.getUTCMonth() + amount);

    const lastDay = new Date(Date.UTC(
      result.getUTCFullYear(),
      result.getUTCMonth() + 1,
      0
    )).getUTCDate();

    result.setUTCDate(Math.min(originalDay, lastDay));
    return result;
  }

  calculateDateBtn.addEventListener("click", function () {
    if (!calcStartDate.value) {
      dateCalculatorResult.textContent = "Please select a start date.";
      return;
    }

    if (
      dateAmount.value.trim() === "" ||
      !Number.isSafeInteger(Number(dateAmount.value)) ||
      Number(dateAmount.value) < 0
    ) {
      dateCalculatorResult.textContent =
        "Please enter a valid non-negative whole number.";
      return;
    }

    const amount = Number(dateAmount.value);
    const direction = dateOperation.value === "add" ? 1 : -1;
    const unit = dateUnit.value;

    let resultDate = parseCalculatorDate(calcStartDate.value);

    if (unit === "days") {
      resultDate.setUTCDate(
        resultDate.getUTCDate() + amount * direction
      );
    } else if (unit === "weeks") {
      resultDate.setUTCDate(
        resultDate.getUTCDate() + amount * 7 * direction
      );
    } else if (unit === "months") {
      resultDate = changeCalculatorMonths(
        resultDate,
        amount * direction
      );
    } else if (unit === "years") {
      resultDate = changeCalculatorMonths(
        resultDate,
        amount * 12 * direction
      );
    }

    dateCalculatorResult.innerHTML = `
      <strong class="date-total">
        ${formatCalculatorDate(resultDate)}
      </strong>
      <div>
        ${formatCalculatorDate(parseCalculatorDate(calcStartDate.value))}
        ${direction > 0 ? "+" : "-"}
        ${amount} ${unit}
      </div>
    `;
  });

  // Clear Button
  clearDateCalculatorBtn.addEventListener("click", function () {
    calcStartDate.value = "";
    dateOperation.value = "add";
    dateAmount.value = "";
    dateUnit.value = "days";

    dateCalculatorResult.innerHTML = `
  <strong class="date-placeholder">
    Your result will appear here.
  </strong>
`;
  });
}



// KIRAEZ - World Clock Converter Global Search

const worldClockCard = document.querySelector(
  '[data-tool="world-clock"]'
);

if (worldClockCard) {
  const cities = [
    ["Kuala Lumpur", "Asia/Kuala_Lumpur"],
    ["Singapore", "Asia/Singapore"],
    ["Bangkok", "Asia/Bangkok"],
    ["Jakarta", "Asia/Jakarta"],
    ["Bali", "Asia/Makassar"],
    ["Manila", "Asia/Manila"],
    ["Hong Kong", "Asia/Hong_Kong"],
    ["Taipei", "Asia/Taipei"],
    ["Tokyo", "Asia/Tokyo"],
    ["Osaka", "Asia/Tokyo"],
    ["Seoul", "Asia/Seoul"],
    ["Beijing", "Asia/Shanghai"],
    ["Shanghai", "Asia/Shanghai"],
    ["Shenzhen", "Asia/Shanghai"],
    ["Chengdu", "Asia/Shanghai"],
    ["Ulaanbaatar", "Asia/Ulaanbaatar"],
    ["Hanoi", "Asia/Ho_Chi_Minh"],
    ["Ho Chi Minh City", "Asia/Ho_Chi_Minh"],
    ["Phnom Penh", "Asia/Phnom_Penh"],
    ["Vientiane", "Asia/Vientiane"],
    ["Yangon", "Asia/Yangon"],
    ["Dhaka", "Asia/Dhaka"],
    ["New Delhi", "Asia/Kolkata"],
    ["Mumbai", "Asia/Kolkata"],
    ["Bengaluru", "Asia/Kolkata"],
    ["Colombo", "Asia/Colombo"],
    ["Kathmandu", "Asia/Kathmandu"],
    ["Karachi", "Asia/Karachi"],
    ["Islamabad", "Asia/Karachi"],
    ["Tashkent", "Asia/Tashkent"],
    ["Almaty", "Asia/Almaty"],
    ["Dubai", "Asia/Dubai"],
    ["Abu Dhabi", "Asia/Dubai"],
    ["Riyadh", "Asia/Riyadh"],
    ["Doha", "Asia/Qatar"],
    ["Kuwait City", "Asia/Kuwait"],
    ["Muscat", "Asia/Muscat"],
    ["Tehran", "Asia/Tehran"],
    ["Baghdad", "Asia/Baghdad"],
    ["Jerusalem", "Asia/Jerusalem"],
    ["Istanbul", "Europe/Istanbul"],
    ["Moscow", "Europe/Moscow"],
    ["Cairo", "Africa/Cairo"],
    ["Johannesburg", "Africa/Johannesburg"],
    ["Nairobi", "Africa/Nairobi"],
    ["Lagos", "Africa/Lagos"],
    ["Casablanca", "Africa/Casablanca"],
    ["Accra", "Africa/Accra"],
    ["London", "Europe/London"],
    ["Dublin", "Europe/Dublin"],
    ["Paris", "Europe/Paris"],
    ["Berlin", "Europe/Berlin"],
    ["Amsterdam", "Europe/Amsterdam"],
    ["Brussels", "Europe/Brussels"],
    ["Madrid", "Europe/Madrid"],
    ["Barcelona", "Europe/Madrid"],
    ["Rome", "Europe/Rome"],
    ["Milan", "Europe/Rome"],
    ["Zurich", "Europe/Zurich"],
    ["Geneva", "Europe/Zurich"],
    ["Vienna", "Europe/Vienna"],
    ["Prague", "Europe/Prague"],
    ["Warsaw", "Europe/Warsaw"],
    ["Athens", "Europe/Athens"],
    ["Helsinki", "Europe/Helsinki"],
    ["Stockholm", "Europe/Stockholm"],
    ["Oslo", "Europe/Oslo"],
    ["Copenhagen", "Europe/Copenhagen"],
    ["Lisbon", "Europe/Lisbon"],
    ["Reykjavik", "Atlantic/Reykjavik"],
    ["Kyiv", "Europe/Kyiv"],
    ["New York", "America/New_York"],
    ["Washington DC", "America/New_York"],
    ["Boston", "America/New_York"],
    ["Miami", "America/New_York"],
    ["Atlanta", "America/New_York"],
    ["Toronto", "America/Toronto"],
    ["Montreal", "America/Toronto"],
    ["Chicago", "America/Chicago"],
    ["Dallas", "America/Chicago"],
    ["Houston", "America/Chicago"],
    ["Denver", "America/Denver"],
    ["Phoenix", "America/Phoenix"],
    ["Los Angeles", "America/Los_Angeles"],
    ["San Francisco", "America/Los_Angeles"],
    ["Seattle", "America/Los_Angeles"],
    ["Vancouver", "America/Vancouver"],
    ["Calgary", "America/Edmonton"],
    ["Mexico City", "America/Mexico_City"],
    ["Havana", "America/Havana"],
    ["Panama City", "America/Panama"],
    ["Bogota", "America/Bogota"],
    ["Lima", "America/Lima"],
    ["Santiago", "America/Santiago"],
    ["Buenos Aires", "America/Argentina/Buenos_Aires"],
    ["Sao Paulo", "America/Sao_Paulo"],
    ["Rio de Janeiro", "America/Sao_Paulo"],
    ["Caracas", "America/Caracas"],
    ["Honolulu", "Pacific/Honolulu"],
    ["Auckland", "Pacific/Auckland"],
    ["Wellington", "Pacific/Auckland"],
    ["Sydney", "Australia/Sydney"],
    ["Melbourne", "Australia/Melbourne"],
    ["Brisbane", "Australia/Brisbane"],
    ["Perth", "Australia/Perth"],
    ["Adelaide", "Australia/Adelaide"],
    ["Darwin", "Australia/Darwin"],
    ["Fiji", "Pacific/Fiji"]
  ].map(([name, timezone]) => ({ name, timezone }));

  let selectedCity1 = cities.find(
    city => city.timezone === "Asia/Kuala_Lumpur"
  );

  let selectedCity2 = cities.find(
    city => city.timezone === "Europe/London"
  );

  worldClockCard.innerHTML = `
    <div class="tool-icon">🌍</div>
    <h3>World Clock Converter</h3>
    <p>Compare current local times between cities around the world.</p>

    <div class="calculator">

      <label for="worldSearch1">First City</label>
      <div class="world-search-wrapper">
        <input
          type="search"
          id="worldSearch1"
          placeholder="Search city..."
          autocomplete="off"
        >
        <div id="worldSuggestions1" class="world-suggestions"></div>
      </div>

      <div id="worldTime1" class="world-clock-result"></div>

      <button id="swapWorldCities" type="button">
        ⇅ Swap Cities
      </button>

      <label for="worldSearch2">Second City</label>
      <div class="world-search-wrapper">
        <input
          type="search"
          id="worldSearch2"
          placeholder="Search city..."
          autocomplete="off"
        >
        <div id="worldSuggestions2" class="world-suggestions"></div>
      </div>

      <div id="worldTime2" class="world-clock-result"></div>

      <div id="worldDifference" class="world-clock-result"></div>

    </div>
  `;

  const search1 = document.getElementById("worldSearch1");
  const search2 = document.getElementById("worldSearch2");
  const suggestions1 = document.getElementById("worldSuggestions1");
  const suggestions2 = document.getElementById("worldSuggestions2");
  const worldTime1 = document.getElementById("worldTime1");
  const worldTime2 = document.getElementById("worldTime2");
  const worldDifference = document.getElementById("worldDifference");
  const swapButton = document.getElementById("swapWorldCities");

  search1.value = selectedCity1.name;
  search2.value = selectedCity2.name;

  function escapeWorldText(value) {
    return value.replace(/[&<>"']/g, character => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;"
    })[character]);
  }

  function showCitySuggestions(input, container, cityNumber) {
    const query = input.value.trim().toLowerCase();

    if (!query) {
      container.innerHTML = "";
      container.style.display = "none";
      return;
    }

    const matches = cities
      .filter(city => city.name.toLowerCase().includes(query))
      .slice(0, 10);

    if (!matches.length) {
      container.innerHTML = `
        <div class="world-no-results">No cities found.</div>
      `;
      container.style.display = "block";
      return;
    }

    container.innerHTML = matches.map((city, index) => `
      <button
        type="button"
        class="world-city-option"
        data-city-index="${cities.indexOf(city)}"
        data-city-number="${cityNumber}"
      >
        ${escapeWorldText(city.name)}
      </button>
    `).join("");

    container.style.display = "block";
  }

  function getCityOffset(timezone, date) {
    const parts = new Intl.DateTimeFormat("en-GB", {
      timeZone: timezone,
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hourCycle: "h23"
    }).formatToParts(date);

    const values = {};

    parts.forEach(part => {
      if (part.type !== "literal") {
        values[part.type] = Number(part.value);
      }
    });

    const localAsUTC = Date.UTC(
      values.year,
      values.month - 1,
      values.day,
      values.hour,
      values.minute,
      values.second
    );

    const currentSecond = Math.floor(date.getTime() / 1000) * 1000;

    return Math.round((localAsUTC - currentSecond) / 60000);
  }

  function formatCityTime(timezone, date) {
    const time = new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: true,
      timeZone: timezone
    }).format(date);

    const localDate = new Intl.DateTimeFormat("en-GB", {
      day: "2-digit",
      month: "long",
      year: "numeric",
      timeZone: timezone
    }).format(date);

    return { time, date: localDate };
  }

  function updateWorldClock() {
    const now = new Date();

    const time1 = formatCityTime(selectedCity1.timezone, now);
    const time2 = formatCityTime(selectedCity2.timezone, now);

    worldTime1.innerHTML = `
      <div class="world-clock-time">${time1.time}</div>
      <small>${time1.date}</small>
    `;

    worldTime2.innerHTML = `
      <div class="world-clock-time">${time2.time}</div>
      <small>${time2.date}</small>
    `;

    const difference =
      getCityOffset(selectedCity2.timezone, now) -
      getCityOffset(selectedCity1.timezone, now);

    const hours = Math.floor(Math.abs(difference) / 60);
    const minutes = Math.abs(difference) % 60;

    let differenceText;

    if (difference === 0) {
      differenceText = "Both cities have the same time.";
    } else {
      differenceText =
        `${selectedCity2.name} is ` +
        `${difference > 0 ? "ahead of" : "behind"} ` +
        `${selectedCity1.name}.`;
    }

    const differenceValue = difference === 0
      ? "Same Time"
      : `${hours > 0 ? hours + " Hours" : ""}` +
        `${hours > 0 && minutes > 0 ? " " : ""}` +
        `${minutes > 0 ? minutes + " Minutes" : ""}`;

    worldDifference.innerHTML = `
      <small>TIME DIFFERENCE</small>
      <div class="world-clock-difference">${differenceValue}</div>
      <div>${differenceText}</div>
    `;
  }

  function selectCity(city, cityNumber) {
    if (cityNumber === 1) {
      selectedCity1 = city;
      search1.value = city.name;
      suggestions1.style.display = "none";
    } else {
      selectedCity2 = city;
      search2.value = city.name;
      suggestions2.style.display = "none";
    }

    updateWorldClock();
  }

  search1.addEventListener("input", () => {
    showCitySuggestions(search1, suggestions1, 1);
  });

  search2.addEventListener("input", () => {
    showCitySuggestions(search2, suggestions2, 2);
  });

  function handleCitySelection(event) {
    const option = event.target.closest(".world-city-option");

    if (!option) return;

    const city = cities[Number(option.dataset.cityIndex)];
    const cityNumber = Number(option.dataset.cityNumber);

    selectCity(city, cityNumber);
  }

  suggestions1.addEventListener("click", handleCitySelection);
  suggestions2.addEventListener("click", handleCitySelection);

  swapButton.addEventListener("click", function () {
    const temp = selectedCity1;
    selectedCity1 = selectedCity2;
    selectedCity2 = temp;

    search1.value = selectedCity1.name;
    search2.value = selectedCity2.name;

    suggestions1.style.display = "none";
    suggestions2.style.display = "none";

    updateWorldClock();
  });

  document.addEventListener("click", function (event) {
    if (!event.target.closest(".world-search-wrapper")) {
      suggestions1.style.display = "none";
      suggestions2.style.display = "none";
    }
  });

  updateWorldClock();

  const worldClockInterval = setInterval(updateWorldClock, 1000);
}


// KIRAEZ - Countdown Calculator

const countdownCard = document.querySelector(
  '[data-tool="countdown-calculator"]'
);

if (countdownCard) {
  countdownCard.innerHTML = `
    <div class="tool-icon">⏳</div>
    <h3>Countdown Calculator</h3>
    <p>Count down the time remaining until a specific date and time.</p>

    <div class="calculator">
      <label for="countdownDate">Target Date</label>
      <input type="date" id="countdownDate">

      <label for="countdownTime">Target Time</label>
      <input type="time" id="countdownTime" value="00:00">

      <button id="startCountdownBtn" type="button">
        Start Countdown
      </button>

      <button id="clearCountdownBtn" type="button">
        Clear
      </button>

      <div id="countdownResult" aria-live="polite">
        <strong>Your countdown will appear here.</strong>
      </div>
    </div>
  `;

  const countdownDate = document.getElementById("countdownDate");
  const countdownTime = document.getElementById("countdownTime");
  const startCountdownBtn = document.getElementById("startCountdownBtn");
  const clearCountdownBtn = document.getElementById("clearCountdownBtn");
  const countdownResult = document.getElementById("countdownResult");

  let countdownInterval = null;
  let targetTimestamp = null;

  function updateCountdown() {
    const remaining = targetTimestamp - Date.now();

    if (remaining <= 0) {
      clearInterval(countdownInterval);
      countdownInterval = null;

      countdownResult.innerHTML = `
        <strong class="date-total">Countdown Complete!</strong>
        <div>Your target date and time has arrived.</div>
      `;
      return;
    }

    const totalSeconds = Math.floor(remaining / 1000);

    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    countdownResult.innerHTML = `
      <div class="countdown-grid">
        <div><strong>${days}</strong><small>Days</small></div>
        <div><strong>${hours}</strong><small>Hours</small></div>
        <div><strong>${minutes}</strong><small>Minutes</small></div>
        <div><strong>${seconds}</strong><small>Seconds</small></div>
      </div>
    `;
  }

  startCountdownBtn.addEventListener("click", function () {
    if (!countdownDate.value || !countdownTime.value) {
      countdownResult.textContent =
        "Please select both target date and time.";
      return;
    }

    const target = new Date(
      `${countdownDate.value}T${countdownTime.value}:00`
    );

    targetTimestamp = target.getTime();

    if (!Number.isFinite(targetTimestamp) ||
        targetTimestamp <= Date.now()) {
      countdownResult.textContent =
        "Please select a future date and time.";
      return;
    }

    clearInterval(countdownInterval);

    updateCountdown();
    countdownInterval = setInterval(updateCountdown, 1000);
  });

  clearCountdownBtn.addEventListener("click", function () {
    clearInterval(countdownInterval);
    countdownInterval = null;
    targetTimestamp = null;

    countdownDate.value = "";
    countdownTime.value = "00:00";

    countdownResult.innerHTML =
      "<strong>Your countdown will appear here.</strong>";
  });
}


// KIRAEZ - Working Days Calculator

const workingDaysCard = document.querySelector(
  '[data-tool="working-days"]'
);

if (workingDaysCard) {
  workingDaysCard.innerHTML = `
    <div class="tool-icon">📆</div>
    <h3>Working Days Calculator</h3>
    <p>Calculate working days between two dates, excluding selected weekends and custom holidays.</p>

    <div class="calculator">

      <label for="workingStartDate">Start Date</label>
      <input type="date" id="workingStartDate">

      <label for="workingEndDate">End Date</label>
      <input type="date" id="workingEndDate">

      <label for="weekendPreset">Weekend Preset</label>
      <select id="weekendPreset">
        <option value="sat-sun">Saturday – Sunday</option>
        <option value="fri-sat">Friday – Saturday</option>
        <option value="sun-mon">Sunday – Monday</option>
        <option value="custom">Custom Selection</option>
      </select>

      <label>Select Non-Working Days</label>
      <div class="working-weekdays">
        <label><input type="checkbox" value="0"> Monday</label>
        <label><input type="checkbox" value="1"> Tuesday</label>
        <label><input type="checkbox" value="2"> Wednesday</label>
        <label><input type="checkbox" value="3"> Thursday</label>
        <label><input type="checkbox" value="4"> Friday</label>
        <label><input type="checkbox" value="5" checked> Saturday</label>
        <label><input type="checkbox" value="6" checked> Sunday</label>
      </div>

      <label for="workingHolidayDate">Add Public Holiday</label>
      <div class="working-holiday-input">
        <input type="date" id="workingHolidayDate">
        <button type="button" id="addWorkingHolidayBtn">Add</button>
      </div>

      <div id="workingHolidayList"></div>

      <button type="button" id="calculateWorkingDaysBtn">
        Calculate Working Days
      </button>

      <button type="button" id="clearWorkingDaysBtn">
        Clear
      </button>

      <div id="workingDaysResult" aria-live="polite">
        <strong>Your result will appear here.</strong>
      </div>

    </div>
  `;

  const startDateInput = document.getElementById("workingStartDate");
  const endDateInput = document.getElementById("workingEndDate");
  const weekendPreset = document.getElementById("weekendPreset");
  const weekdayCheckboxes = workingDaysCard.querySelectorAll(
    '.working-weekdays input[type="checkbox"]'
  );

  const holidayDateInput = document.getElementById("workingHolidayDate");
  const addHolidayBtn = document.getElementById("addWorkingHolidayBtn");
  const holidayList = document.getElementById("workingHolidayList");

  const calculateBtn = document.getElementById("calculateWorkingDaysBtn");
  const clearBtn = document.getElementById("clearWorkingDaysBtn");
  const result = document.getElementById("workingDaysResult");

  let publicHolidays = [];

  function getSelectedWeekdays() {
    return Array.from(weekdayCheckboxes)
      .filter(checkbox => checkbox.checked)
      .map(checkbox => Number(checkbox.value));
  }

  function applyWeekendPreset(preset) {
    let selectedDays = [];

    if (preset === "sat-sun") {
      selectedDays = [5, 6];
    } else if (preset === "fri-sat") {
      selectedDays = [4, 5];
    } else if (preset === "sun-mon") {
      selectedDays = [0, 6];
    }

    if (preset !== "custom") {
      weekdayCheckboxes.forEach(checkbox => {
        checkbox.checked = selectedDays.includes(Number(checkbox.value));
      });
    }
  }

  weekendPreset.addEventListener("change", function () {
    applyWeekendPreset(this.value);
  });

  weekdayCheckboxes.forEach(checkbox => {
    checkbox.addEventListener("change", function () {
      weekendPreset.value = "custom";
    });
  });

  function renderHolidayList() {
    holidayList.innerHTML = "";

    if (publicHolidays.length === 0) {
      holidayList.textContent = "No holidays added.";
      return;
    }

    publicHolidays.forEach(date => {
      const item = document.createElement("div");
      item.className = "working-holiday-item";

      const dateText = document.createElement("span");
      dateText.textContent = date;

      const removeBtn = document.createElement("button");
      removeBtn.type = "button";
      removeBtn.textContent = "Remove";

      removeBtn.addEventListener("click", function () {
        publicHolidays = publicHolidays.filter(
          holiday => holiday !== date
        );
        renderHolidayList();
      });

      item.appendChild(dateText);
      item.appendChild(removeBtn);
      holidayList.appendChild(item);
    });
  }

  addHolidayBtn.addEventListener("click", function () {
    const holiday = holidayDateInput.value;

    if (!holiday) {
      result.textContent = "Please select a holiday date.";
      return;
    }

    if (publicHolidays.includes(holiday)) {
      result.textContent = "This holiday date has already been added.";
      return;
    }

    publicHolidays.push(holiday);
    publicHolidays.sort();

    holidayDateInput.value = "";
    renderHolidayList();
    result.innerHTML = "<strong>Holiday added successfully.</strong>";
  });

  calculateBtn.addEventListener("click", function () {
    const startValue = startDateInput.value;
    const endValue = endDateInput.value;

    if (!startValue || !endValue) {
      result.textContent = "Please select both start and end dates.";
      return;
    }

    const startDate = new Date(startValue + "T00:00:00Z");
    const endDate = new Date(endValue + "T00:00:00Z");

    if (endDate < startDate) {
      result.textContent = "End Date must be on or after Start Date.";
      return;
    }

    const selectedWeekdays = getSelectedWeekdays();

    if (selectedWeekdays.length === 7) {
      result.textContent = "Please select at least one working day.";
      return;
    }

    const holidaySet = new Set(publicHolidays);

    let calendarDays = 0;
    let weekendDays = 0;
    let holidayCount = 0;
    let workingDays = 0;

    const oneDay = 24 * 60 * 60 * 1000;

    for (
      let current = startDate.getTime();
      current <= endDate.getTime();
      current += oneDay
    ) {
      calendarDays++;

      const date = new Date(current);
      const day = (date.getUTCDay() + 6) % 7;

      const dateString = date.toISOString().slice(0, 10);

      if (selectedWeekdays.includes(day)) {
        weekendDays++;
      } else if (holidaySet.has(dateString)) {
        holidayCount++;
      } else {
        workingDays++;
      }
    }

    result.innerHTML = `
      <div class="working-days-summary">
        <div>
          <span>Calendar Days</span>
          <strong>${calendarDays}</strong>
        </div>
        <div>
          <span>Weekend Days</span>
          <strong>${weekendDays}</strong>
        </div>
        <div>
          <span>Public Holidays</span>
          <strong>${holidayCount}</strong>
        </div>
        <div>
          <span>Working Days</span>
          <strong>${workingDays}</strong>
        </div>
      </div>
      <small>Both start and end dates are included.</small>
    `;
  });

  clearBtn.addEventListener("click", function () {
    startDateInput.value = "";
    endDateInput.value = "";
    holidayDateInput.value = "";

    weekendPreset.value = "sat-sun";
    applyWeekendPreset("sat-sun");

    publicHolidays = [];
    renderHolidayList();

    result.innerHTML =
      "<strong>Your result will appear here.</strong>";
  });

  renderHolidayList();
}


// KIRAEZ - Word Counter

const wordCard = document.querySelector('[data-tool="word-counter"]');

if (wordCard) {
  wordCard.innerHTML = `
    <div class="tool-icon">Aa</div>
    <h3>Word Counter</h3>
    <p>Count words, characters and sentences instantly.</p>

    <div class="calculator">
      <label for="wordText">Enter Your Text</label>

      <textarea
        id="wordText"
        rows="7"
        placeholder="Type or paste your text here..."
      ></textarea>

      <div class="word-stats">
        <div class="word-stat">
          <strong id="wordCount">0</strong>
          <span>Words</span>
        </div>

        <div class="word-stat">
          <strong id="charCount">0</strong>
          <span>Characters</span>
        </div>

        <div class="word-stat">
          <strong id="charNoSpace">0</strong>
          <span>No Spaces</span>
        </div>

        <div class="word-stat">
          <strong id="sentenceCount">0</strong>
          <span>Sentences</span>
        </div>

        <div class="word-stat">
          <strong id="paragraphCount">0</strong>
          <span>Paragraphs</span>
        </div>
      </div>

      <button id="clearText" type="button">
        Clear Text
      </button>
    </div>
  `;

  const wordText = document.getElementById("wordText");

  const wordCount = document.getElementById("wordCount");
  const charCount = document.getElementById("charCount");
  const charNoSpace = document.getElementById("charNoSpace");
  const sentenceCount = document.getElementById("sentenceCount");
  const paragraphCount = document.getElementById("paragraphCount");
  const clearText = document.getElementById("clearText");

  function updateWordCount() {
    const text = wordText.value;

    const words = text.trim()
      ? text.trim().split(/\s+/).length
      : 0;

    const characters = text.length;

    const charactersWithoutSpaces = text.replace(/\s/g, "").length;

    const sentences = text
      .split(/[.!?]+/)
      .filter(sentence => sentence.trim().length > 0)
      .length;

    const paragraphs = text.trim()
      ? text.split(/\n\s*\n/).filter(p => p.trim().length > 0).length
      : 0;

    wordCount.textContent = words;
    charCount.textContent = characters;
    charNoSpace.textContent = charactersWithoutSpaces;
    sentenceCount.textContent = sentences;
    paragraphCount.textContent = paragraphs;
  }

  wordText.addEventListener("input", updateWordCount);

  clearText.addEventListener("click", function () {
    wordText.value = "";
    updateWordCount();
    wordText.focus();
  });

  updateWordCount();
}


// KIRAEZ - Text Case Converter

const textCaseCard = document.querySelector(
  '[data-tool="text-case-converter"]'
);

if (textCaseCard) {
  textCaseCard.innerHTML = `
    <div class="tool-icon">🔠</div>
    <h3>Text Case Converter</h3>
    <p>Convert text into different letter cases instantly.</p>

    <div class="calculator">
      <label for="caseInput">Enter Your Text</label>

      <textarea
        id="caseInput"
        rows="7"
        placeholder="Type or paste your text here..."
      ></textarea>

      <div class="case-buttons">
        <button type="button" data-case="upper">UPPERCASE</button>
        <button type="button" data-case="lower">lowercase</button>
        <button type="button" data-case="title">Title Case</button>
        <button type="button" data-case="sentence">Sentence case</button>
      </div>

      <label for="caseOutput">Converted Text</label>

      <textarea
        id="caseOutput"
        rows="7"
        placeholder="Your converted text will appear here..."
        readonly
      ></textarea>

      <button id="copyCase" type="button">Copy Result</button>
      <button id="clearCase" type="button">Clear</button>
    </div>
  `;

  const caseInput = textCaseCard.querySelector("#caseInput");
  const caseOutput = textCaseCard.querySelector("#caseOutput");
  const caseButtons = textCaseCard.querySelectorAll("[data-case]");
  const copyCase = textCaseCard.querySelector("#copyCase");
  const clearCase = textCaseCard.querySelector("#clearCase");

  caseButtons.forEach(button => {
    button.addEventListener("click", function () {
      const text = caseInput.value;
      const mode = button.dataset.case;

      if (!text.trim()) {
        caseOutput.value = "";
        caseInput.focus();
        return;
      }

      let converted = text;

      if (mode === "upper") {
        converted = text.toUpperCase();
      }

      if (mode === "lower") {
        converted = text.toLowerCase();
      }

      if (mode === "title") {
        converted = text.toLowerCase().replace(
          /\b\p{L}/gu,
          letter => letter.toUpperCase()
        );
      }

      if (mode === "sentence") {
        converted = text.toLowerCase().replace(
          /(^\s*\p{L}|[.!?]\s+\p{L})/gu,
          match => match.toUpperCase()
        );
      }

      caseOutput.value = converted;
    });
  });

  copyCase.addEventListener("click", async function () {
    if (!caseOutput.value) {
      caseOutput.focus();
      return;
    }

    try {
      await navigator.clipboard.writeText(caseOutput.value);
      copyCase.textContent = "Copied!";
    } catch (error) {
      caseOutput.select();
      document.execCommand("copy");
      copyCase.textContent = "Copied!";
    }
  });

  clearCase.addEventListener("click", function () {
    caseInput.value = "";
    caseOutput.value = "";
    copyCase.textContent = "Copy Result";
    caseInput.focus();
  });
}


// KIRAEZ - Text Cleaner

const textCleanerCard = document.querySelector(
  '[data-tool="text-cleaner"]'
);

if (textCleanerCard) {
  textCleanerCard.innerHTML = `
    <div class="tool-icon">🧹</div>
    <h3>Text Cleaner</h3>
    <p>Clean text by removing extra spaces and empty lines.</p>

    <div class="calculator">
      <label for="cleanerInput">Enter Your Text</label>
      <textarea
        id="cleanerInput"
        rows="7"
        placeholder="Type or paste your text here..."
      ></textarea>

      <div class="case-buttons">
        <button type="button" id="removeSpaces">
          Remove Extra Spaces
        </button>
        <button type="button" id="trimSpaces">
          Trim Spaces
        </button>
        <button type="button" id="removeEmptyLines">
          Remove Empty Lines
        </button>
      </div>

      <label for="cleanerOutput">Cleaned Text</label>
      <textarea
        id="cleanerOutput"
        rows="7"
        placeholder="Your cleaned text will appear here..."
        readonly
      ></textarea>

      <button id="copyCleanedText" type="button">Copy Result</button>
      <button id="clearCleanedText" type="button">Clear</button>
    </div>
  `;

  const cleanerInput = textCleanerCard.querySelector("#cleanerInput");
  const cleanerOutput = textCleanerCard.querySelector("#cleanerOutput");

  const removeSpaces = textCleanerCard.querySelector("#removeSpaces");
  const trimSpaces = textCleanerCard.querySelector("#trimSpaces");
  const removeEmptyLines = textCleanerCard.querySelector("#removeEmptyLines");
  const copyCleanedText = textCleanerCard.querySelector("#copyCleanedText");
  const clearCleanedText = textCleanerCard.querySelector("#clearCleanedText");

  removeSpaces.addEventListener("click", function () {
    cleanerOutput.value = cleanerInput.value.replace(/[ \t]+/g, " ").trim();
  });

  trimSpaces.addEventListener("click", function () {
    cleanerOutput.value = cleanerInput.value
      .split("\n")
      .map(line => line.trim())
      .join("\n");
  });

  removeEmptyLines.addEventListener("click", function () {
    cleanerOutput.value = cleanerInput.value
      .split("\n")
      .filter(line => line.trim() !== "")
      .join("\n");
  });

  copyCleanedText.addEventListener("click", async function () {
    if (!cleanerOutput.value) return;

    try {
      await navigator.clipboard.writeText(cleanerOutput.value);
      copyCleanedText.textContent = "Copied!";
    } catch (error) {
      cleanerOutput.select();
      document.execCommand("copy");
      copyCleanedText.textContent = "Copied!";
    }
  });

  clearCleanedText.addEventListener("click", function () {
    cleanerInput.value = "";
    cleanerOutput.value = "";
    copyCleanedText.textContent = "Copy Result";
    cleanerInput.focus();
  });
}


// KIRAEZ - Remove Duplicate Lines

const duplicateLinesCard = document.querySelector(
  '[data-tool="duplicate-lines"]'
);

if (duplicateLinesCard) {
  duplicateLinesCard.innerHTML = `
    <div class="tool-icon">≡</div>
    <h3>Remove Duplicate Lines</h3>
    <p>Remove repeated lines from your text quickly and easily.</p>

    <div class="calculator">
      <label for="duplicateInput">Enter Your Text</label>
      <textarea
        id="duplicateInput"
        rows="7"
        placeholder="Paste your text here..."
      ></textarea>

      <label class="case-sensitive-option">
    <input type="checkbox" id="caseSensitive">
    <span>Case Sensitive</span>
</label>

      <button type="button" id="removeDuplicates">
        Remove Duplicate Lines
      </button>

      <label for="duplicateOutput">Cleaned Text</label>
      <textarea
        id="duplicateOutput"
        rows="7"
        placeholder="Your result will appear here..."
        readonly
      ></textarea>

      <button id="copyDuplicates" type="button">Copy Result</button>
      <button id="clearDuplicates" type="button">Clear</button>
    </div>
  `;

  const duplicateInput = duplicateLinesCard.querySelector("#duplicateInput");
  const duplicateOutput = duplicateLinesCard.querySelector("#duplicateOutput");
  const caseSensitive = duplicateLinesCard.querySelector("#caseSensitive");
  const removeDuplicates = duplicateLinesCard.querySelector("#removeDuplicates");
  const copyDuplicates = duplicateLinesCard.querySelector("#copyDuplicates");
  const clearDuplicates = duplicateLinesCard.querySelector("#clearDuplicates");

  removeDuplicates.addEventListener("click", function () {
    const lines = duplicateInput.value.split(/\r?\n/);
    const seen = new Set();
    const result = [];

    lines.forEach(line => {
      const key = caseSensitive.checked
        ? line
        : line.toLowerCase();

      if (!seen.has(key)) {
        seen.add(key);
        result.push(line);
      }
    });

    duplicateOutput.value = result.join("\n");
  });

  copyDuplicates.addEventListener("click", async function () {
    if (!duplicateOutput.value) return;

    try {
      await navigator.clipboard.writeText(duplicateOutput.value);
      copyDuplicates.textContent = "Copied!";
    } catch (error) {
      duplicateOutput.select();
      document.execCommand("copy");
      copyDuplicates.textContent = "Copied!";
    }
  });

  clearDuplicates.addEventListener("click", function () {
    duplicateInput.value = "";
    duplicateOutput.value = "";
    caseSensitive.checked = false;
    copyDuplicates.textContent = "Copy Result";
    duplicateInput.focus();
  });
}


// KIRAEZ - Text to Slug Generator

const textSlugCard = document.querySelector(
  '[data-tool="text-slug-generator"]'
);

if (textSlugCard) {
  textSlugCard.innerHTML = `
    <div class="tool-icon">🔗</div>
    <h3>Text to Slug Generator</h3>
    <p>Convert text into clean, SEO-friendly URL slugs.</p>

    <div class="calculator">
      <label for="slugInput">Enter Your Text</label>
      <textarea
        id="slugInput"
        rows="5"
        placeholder="Enter your title or text here..."
      ></textarea>

      <button type="button" id="generateSlug">
        Generate Slug
      </button>

      <label for="slugOutput">Generated Slug</label>
      <textarea
        id="slugOutput"
        rows="3"
        placeholder="Your slug will appear here..."
      ></textarea>

      <button type="button" id="swapSlug">⇅ Swap</button>
      <button type="button" id="copySlug">Copy Result</button>
      <button type="button" id="clearSlug">Clear</button>
    </div>
  `;

  const slugInput = textSlugCard.querySelector("#slugInput");
  const slugOutput = textSlugCard.querySelector("#slugOutput");
  const generateSlug = textSlugCard.querySelector("#generateSlug");
  const swapSlug = textSlugCard.querySelector("#swapSlug");
  const copySlug = textSlugCard.querySelector("#copySlug");
  const clearSlug = textSlugCard.querySelector("#clearSlug");

  generateSlug.addEventListener("click", function () {
    const text = slugInput.value.trim();

    const slug = text
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .replace(/&/g, " and ")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");

    slugOutput.value = slug;
  });

  swapSlug.addEventListener("click", function () {
    const temp = slugInput.value;
    slugInput.value = slugOutput.value;
    slugOutput.value = temp;
  });

  copySlug.addEventListener("click", async function () {
    if (!slugOutput.value) return;

    try {
      await navigator.clipboard.writeText(slugOutput.value);
      copySlug.textContent = "Copied!";
    } catch (error) {
      slugOutput.select();
      document.execCommand("copy");
      copySlug.textContent = "Copied!";
    }
  });

  clearSlug.addEventListener("click", function () {
    slugInput.value = "";
    slugOutput.value = "";
    copySlug.textContent = "Copy Result";
    slugInput.focus();
  });
}


// KIRAEZ - Base64 Encoder & Decoder

const base64Card = document.querySelector(
  '[data-tool="base64-converter"]'
);

if (base64Card) {
  base64Card.innerHTML = `
    <div class="tool-icon">🔐</div>
    <h3>Base64 Encoder & Decoder</h3>
    <p>Encode and decode text using Base64 format.</p>

    <div class="calculator">
      <label for="base64Input">Enter Your Text</label>
      <textarea
        id="base64Input"
        rows="5"
        placeholder="Enter text or Base64 here..."
      ></textarea>

      <button type="button" id="encodeBase64">
        Encode
      </button>

      <button type="button" id="decodeBase64">
        Decode
      </button>

      <label for="base64Output">Result</label>
      <textarea
        id="base64Output"
        rows="3"
        placeholder="Your result will appear here..."
      ></textarea>

      <button type="button" id="swapBase64">⇅ Swap</button>
      <button type="button" id="copyBase64">Copy Result</button>
      <button type="button" id="clearBase64">Clear</button>

      <p id="base64Message" role="status"></p>
    </div>
  `;

  const base64Input = base64Card.querySelector("#base64Input");
  const base64Output = base64Card.querySelector("#base64Output");
  const encodeBase64 = base64Card.querySelector("#encodeBase64");
  const decodeBase64 = base64Card.querySelector("#decodeBase64");
  const swapBase64 = base64Card.querySelector("#swapBase64");
  const copyBase64 = base64Card.querySelector("#copyBase64");
  const clearBase64 = base64Card.querySelector("#clearBase64");
  const base64Message = base64Card.querySelector("#base64Message");

  // Encode text to Base64 (supports Unicode)
  encodeBase64.addEventListener("click", function () {
    const text = base64Input.value;

    if (!text.trim()) {
      base64Message.textContent = "Please enter some text first.";
      base64Output.value = "";
      return;
    }

    const bytes = new TextEncoder().encode(text);
    let binary = "";

    bytes.forEach(byte => {
      binary += String.fromCharCode(byte);
    });

    base64Output.value = btoa(binary);
    base64Message.textContent = "";
  });

  // Decode Base64 to text (supports Unicode)
  decodeBase64.addEventListener("click", function () {
    const text = base64Input.value.trim();

    if (!text) {
      base64Message.textContent = "Please enter Base64 text first.";
      base64Output.value = "";
      return;
    }

    try {
      const binary = atob(text);
      const bytes = Uint8Array.from(binary, char => char.charCodeAt(0));
      const decoded = new TextDecoder("utf-8", { fatal: true }).decode(bytes);

      base64Output.value = decoded;
      base64Message.textContent = "";
    } catch (error) {
      base64Output.value = "";
      base64Message.textContent = "Invalid Base64 input. Please check your text.";
    }
  });

  // Swap input and output
  swapBase64.addEventListener("click", function () {
    const temp = base64Input.value;
    base64Input.value = base64Output.value;
    base64Output.value = temp;
    base64Message.textContent = "";
  });

  // Copy result
  copyBase64.addEventListener("click", async function () {
    if (!base64Output.value) {
      base64Message.textContent = "No result to copy.";
      return;
    }

    try {
      await navigator.clipboard.writeText(base64Output.value);
      copyBase64.textContent = "Copied!";
    } catch (error) {
      base64Output.select();
      document.execCommand("copy");
      copyBase64.textContent = "Copied!";
    }
  });

  // Clear all
  clearBase64.addEventListener("click", function () {
    base64Input.value = "";
    base64Output.value = "";
    base64Message.textContent = "";
    copyBase64.textContent = "Copy Result";
    base64Input.focus();
  });
}

// KIRAEZ - NATO Phonetic Alphabet Converter

const natoCard = document.querySelector(
  '[data-tool="nato-converter"]'
);

if (natoCard) {
  natoCard.innerHTML = `
    <div class="tool-icon">📡</div>
    <h3>NATO Phonetic Alphabet Converter</h3>
    <p>Convert letters into NATO phonetic alphabet words.</p>

    <div class="calculator">
      <label for="natoInput">Enter Your Text</label>
      <textarea
        id="natoInput"
        rows="5"
        placeholder="Enter letters, numbers or words..."
      ></textarea>

      <button type="button" id="convertNato">
        Convert to NATO
      </button>

      <label for="natoOutput">NATO Phonetic Result</label>
      <textarea
        id="natoOutput"
        rows="5"
        placeholder="Your result will appear here..."
      ></textarea>

      <button type="button" id="swapNato">⇅ Swap</button>
      <button type="button" id="copyNato">Copy Result</button>
      <button type="button" id="clearNato">Clear</button>
    </div>
  `;

  const natoInput = natoCard.querySelector("#natoInput");
  const natoOutput = natoCard.querySelector("#natoOutput");
  const convertNato = natoCard.querySelector("#convertNato");
  const swapNato = natoCard.querySelector("#swapNato");
  const copyNato = natoCard.querySelector("#copyNato");
  const clearNato = natoCard.querySelector("#clearNato");

  const natoAlphabet = {
    A: "Alfa", B: "Bravo", C: "Charlie", D: "Delta",
    E: "Echo", F: "Foxtrot", G: "Golf", H: "Hotel",
    I: "India", J: "Juliett", K: "Kilo", L: "Lima",
    M: "Mike", N: "November", O: "Oscar", P: "Papa",
    Q: "Quebec", R: "Romeo", S: "Sierra", T: "Tango",
    U: "Uniform", V: "Victor", W: "Whiskey",
    X: "X-ray", Y: "Yankee", Z: "Zulu",
    0: "Zero", 1: "One", 2: "Two", 3: "Three",
    4: "Four", 5: "Five", 6: "Six", 7: "Seven",
    8: "Eight", 9: "Nine"
  };

  convertNato.addEventListener("click", function () {
    const text = natoInput.value.toUpperCase();

    if (!text.trim()) {
      natoOutput.value = "";
      return;
    }

    natoOutput.value = Array.from(text)
      .map(char => {
        if (natoAlphabet[char]) return natoAlphabet[char];
        if (char === " ") return "/";
        return char;
      })
      .join(" ");
  });

  swapNato.addEventListener("click", function () {
    const temp = natoInput.value;
    natoInput.value = natoOutput.value;
    natoOutput.value = temp;
  });

  copyNato.addEventListener("click", async function () {
    if (!natoOutput.value) return;

    try {
      await navigator.clipboard.writeText(natoOutput.value);
      copyNato.textContent = "Copied!";
    } catch (error) {
      natoOutput.select();
      document.execCommand("copy");
      copyNato.textContent = "Copied!";
    }
  });

  clearNato.addEventListener("click", function () {
    natoInput.value = "";
    natoOutput.value = "";
    copyNato.textContent = "Copy Result";
    natoInput.focus();
  });
}


// KIRAEZ - Text Diff Checker

const textDiffCard = document.querySelector(
  '[data-tool="text-diff-checker"]'
);

if (textDiffCard) {
  textDiffCard.innerHTML = `
    <div class="tool-icon">🔍</div>
    <h3>Text Diff Checker</h3>
    <p>Compare two texts and highlight the differences.</p>

    <div class="calculator">
      <label for="diffOriginal">Original Text</label>
      <textarea
        id="diffOriginal"
        rows="6"
        placeholder="Paste original text here..."
      ></textarea>

      <label for="diffNew">New Text</label>
      <textarea
        id="diffNew"
        rows="6"
        placeholder="Paste new text here..."
      ></textarea>

      <button type="button" id="compareDiff">
        Compare Text
      </button>

      
<label for="diffResult">Comparison Result</label>
<div
  id="diffResult"
  class="diff-result"
  style="text-align: left !important; display: block !important; width: 100%; box-sizing: border-box; padding: 12px;"
>
  Your comparison result will appear here...
</div>


      <div id="diffSummary" class="diff-summary"></div>

      <button type="button" id="copyDiff">Copy Result</button>
      <button type="button" id="clearDiff">Clear</button>
    </div>
  `;

  const diffOriginal = textDiffCard.querySelector("#diffOriginal");
  const diffNew = textDiffCard.querySelector("#diffNew");
  const compareDiff = textDiffCard.querySelector("#compareDiff");
  const diffResult = textDiffCard.querySelector("#diffResult");
  const diffSummary = textDiffCard.querySelector("#diffSummary");
  const copyDiff = textDiffCard.querySelector("#copyDiff");
  const clearDiff = textDiffCard.querySelector("#clearDiff");

  let currentDiffText = "";

  compareDiff.addEventListener("click", function () {
    const original = diffOriginal.value;
    const updated = diffNew.value;

    if (!original.trim() && !updated.trim()) {
      diffResult.textContent = "Please enter both texts to compare.";
      diffSummary.textContent = "";
      currentDiffText = "";
      return;
    }

    const oldWords = original.match(/\S+/g) || [];
    const newWords = updated.match(/\S+/g) || [];

    const rows = oldWords.length + 1;
    const cols = newWords.length + 1;

    const dp = Array.from({ length: rows }, () =>
      new Array(cols).fill(0)
    );

    for (let i = oldWords.length - 1; i >= 0; i--) {
      for (let j = newWords.length - 1; j >= 0; j--) {
        dp[i][j] = oldWords[i] === newWords[j]
          ? dp[i + 1][j + 1] + 1
          : Math.max(dp[i + 1][j], dp[i][j + 1]);
      }
    }

    const operations = [];
    let i = 0;
    let j = 0;

    while (i < oldWords.length || j < newWords.length) {
      if (
        i < oldWords.length &&
        j < newWords.length &&
        oldWords[i] === newWords[j]
      ) {
        operations.push({ type: "same", word: oldWords[i] });
        i++;
        j++;
      } else if (
        i < oldWords.length &&
        (j >= newWords.length || dp[i + 1][j] >= dp[i][j + 1])
      ) {
        operations.push({ type: "removed", word: oldWords[i] });
        i++;
      } else {
        operations.push({ type: "added", word: newWords[j] });
        j++;
      }
    }

    const escapeHTML = function (value) {
      return value.replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
      })[char]);
    };

    diffResult.innerHTML = operations.map(item => {
      const word = escapeHTML(item.word);

      if (item.type === "added") {
        return `<span class="diff-added">${word}</span>`;
      }

      if (item.type === "removed") {
        return `<span class="diff-removed">${word}</span>`;
      }

      return `<span class="diff-same">${word}</span>`;
    }).join(" ");

    const added = operations.filter(item => item.type === "added").length;
    const removed = operations.filter(item => item.type === "removed").length;
    const unchanged = operations.filter(item => item.type === "same").length;

    diffSummary.textContent =
      `Added: ${added} | Removed: ${removed} | Unchanged: ${unchanged}`;

    currentDiffText = operations.map(item => {
      const prefix = item.type === "added" ? "[ADDED] "
        : item.type === "removed" ? "[REMOVED] " : "";

      return prefix + item.word;
    }).join(" ");
  });

  copyDiff.addEventListener("click", async function () {
    if (!currentDiffText) return;

    try {
      await navigator.clipboard.writeText(currentDiffText);
      copyDiff.textContent = "Copied!";
    } catch (error) {
      const temp = document.createElement("textarea");
      temp.value = currentDiffText;
      document.body.appendChild(temp);
      temp.select();
      document.execCommand("copy");
      temp.remove();
      copyDiff.textContent = "Copied!";
    }
  });

  clearDiff.addEventListener("click", function () {
    diffOriginal.value = "";
    diffNew.value = "";
    diffResult.textContent = "Your comparison result will appear here...";
    diffSummary.textContent = "";
    currentDiffText = "";
    copyDiff.textContent = "Copy Result";
    diffOriginal.focus();
  });
}

// KIRAEZ - Word Frequency Counter

const wordFrequencyCard = document.querySelector(
  '[data-tool="word-frequency"]'
);

if (wordFrequencyCard) {
  wordFrequencyCard.innerHTML = `
    <div class="tool-icon">🔤</div>
    <h3>Word Frequency Counter</h3>
    <p>Count how often each word appears in your text.</p>

    <div class="calculator">
      <label for="frequencyInput">Enter Your Text</label>
      <textarea
        id="frequencyInput"
        rows="6"
        placeholder="Type or paste your text here..."
      ></textarea>

      <button type="button" id="analyzeFrequency">
        Analyze Text
      </button>

      <div id="frequencySummary" class="frequency-summary"></div>

      <label>Word Frequency Results</label>
      <div id="frequencyResult" class="frequency-result">
        Your word frequency results will appear here...
      </div>

      <button type="button" id="copyFrequency">Copy Result</button>
      <button type="button" id="clearFrequency">Clear</button>
    </div>
  `;

  const frequencyInput = wordFrequencyCard.querySelector("#frequencyInput");
  const analyzeFrequency = wordFrequencyCard.querySelector("#analyzeFrequency");
  const frequencySummary = wordFrequencyCard.querySelector("#frequencySummary");
  const frequencyResult = wordFrequencyCard.querySelector("#frequencyResult");
  const copyFrequency = wordFrequencyCard.querySelector("#copyFrequency");
  const clearFrequency = wordFrequencyCard.querySelector("#clearFrequency");

  let currentFrequencyText = "";

  analyzeFrequency.addEventListener("click", function () {
    const text = frequencyInput.value.trim();

    if (!text) {
      frequencySummary.textContent = "Please enter some text first.";
      frequencyResult.textContent = "";
      currentFrequencyText = "";
      return;
    }

    const words = text.match(/[\p{L}\p{N}]+(?:['’][\p{L}\p{N}]+)*/gu) || [];

    const frequency = new Map();

    words.forEach(word => {
      const key = word.toLowerCase();
      frequency.set(key, (frequency.get(key) || 0) + 1);
    });

    const sortedWords = Array.from(frequency.entries())
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));

    const totalWords = words.length;
    const uniqueWords = sortedWords.length;

    frequencySummary.textContent =
      `Total Words: ${totalWords} | Unique Words: ${uniqueWords}`;

    frequencyResult.innerHTML = `
      <div class="frequency-header">
        <span>Word</span>
        <span>Count</span>
        <span>Percentage</span>
      </div>
      ${sortedWords.map(([word, count]) => {
        const percentage = (count / totalWords * 100).toFixed(2);

        return `
          <div class="frequency-row">
            <span>${word.replace(/[&<>"']/g, char => ({
              "&": "&amp;",
              "<": "&lt;",
              ">": "&gt;",
              '"': "&quot;",
              "'": "&#39;"
            })[char])}</span>
            <span>${count}</span>
            <span>${percentage}%</span>
          </div>
        `;
      }).join("")}
    `;

    currentFrequencyText = [
      `Total Words: ${totalWords}`,
      `Unique Words: ${uniqueWords}`,
      "",
      "Word | Count | Percentage",
      ...sortedWords.map(([word, count]) => {
        const percentage = (count / totalWords * 100).toFixed(2);
        return `${word} | ${count} | ${percentage}%`;
      })
    ].join("\n");
  });

  copyFrequency.addEventListener("click", async function () {
    if (!currentFrequencyText) return;

    try {
      await navigator.clipboard.writeText(currentFrequencyText);
      copyFrequency.textContent = "Copied!";
    } catch (error) {
      const temp = document.createElement("textarea");
      temp.value = currentFrequencyText;
      document.body.appendChild(temp);
      temp.select();
      document.execCommand("copy");
      temp.remove();
      copyFrequency.textContent = "Copied!";
    }
  });

  clearFrequency.addEventListener("click", function () {
    frequencyInput.value = "";
    frequencySummary.textContent = "";
    frequencyResult.textContent =
      "Your word frequency results will appear here...";
    currentFrequencyText = "";
    copyFrequency.textContent = "Copy Result";
    frequencyInput.focus();
  });
}



// KIRAEZ - Clear Buttons for All Calculators

function addClearButton(buttonId, inputs, resultId, defaultMessage) {
  const calculateButton = document.getElementById(buttonId);

  if (!calculateButton) return;

  const clearButton = document.createElement("button");

  clearButton.type = "button";
  clearButton.id = buttonId + "Clear";
  clearButton.className = "clear-calculator-btn";
  clearButton.textContent = "Clear";

  calculateButton.insertAdjacentElement("afterend", clearButton);

  clearButton.addEventListener("click", function () {
    inputs.forEach(function (inputId) {
      const input = document.getElementById(inputId);
      if (input) input.value = "";
    });

    const result = document.getElementById(resultId);

    if (result) {
      result.textContent = defaultMessage;
    }
  });
}

// Percentage Calculator
addClearButton(
  "calculateBtn",
  ["percentage", "baseNumber"],
  "result",
  "Your result will appear here."
);

// Discount Calculator
addClearButton(
  "discountBtn",
  ["originalPrice", "discountPercentage"],
  "discountResult",
  "Your result will appear here."
);

// Age Calculator
addClearButton(
  "ageBtn",
  ["birthDate"],
  "ageResult",
  "Your age will appear here."
);

// Date Difference Calculator
addClearButton(
  "dateBtn",
  ["startDate", "endDate"],
  "dateResult",
  "Your result will appear here."
);

// KIRAEZ - Search and Category Filter

const toolSearch = document.getElementById("toolSearch");
const categoryButtons = document.querySelectorAll(".category-btn");
const toolCards = document.querySelectorAll(".tool-card");
const toolGrid = document.querySelector(".tool-grid");

const noToolsMessage = document.createElement("p");
noToolsMessage.className = "no-tools-message";
noToolsMessage.textContent = "No tools found. Try another search.";

toolGrid.appendChild(noToolsMessage);
let selectedCategory = "all";

function filterTools() {
  const searchValue = toolSearch.value.toLowerCase().trim();
  let visibleTools = 0;

  toolCards.forEach(function (card) {
    const title = card.querySelector("h3")?.textContent.toLowerCase() || "";
    const description = card.querySelector("p")?.textContent.toLowerCase() || "";
    const category = card.dataset.category || "";

    const matchesSearch = title.split(/\s+/).some(word => word.startsWith(searchValue));

    const matchesCategory =
      selectedCategory === "all" ||
      category === selectedCategory;

    const isVisible = matchesSearch && matchesCategory;

card.style.display = isVisible ? "" : "none";

  if (isVisible) {
    visibleTools++;
  }
  });

  noToolsMessage.style.display =
    visibleTools === 0 ? "block" : "none";

}

if (toolSearch) {
  toolSearch.addEventListener("input", filterTools);
}

categoryButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    categoryButtons.forEach(btn => btn.classList.remove("active"));

    button.classList.add("active");
    selectedCategory = button.dataset.category;

    filterTools();
  });
});


// KIRAEZ - BMI CALCULATOR

const bmiCard = document.querySelector('[data-tool="bmi"]');

if (bmiCard) {
  bmiCard.innerHTML = `
    <div class="tool-icon">⚖️</div>
    <h3>BMI Calculator</h3>
    <p>Calculate your Body Mass Index based on height and weight.</p>

    <div class="calculator">
      <label for="bmiWeight">Weight (kg)</label>
      <input type="number" id="bmiWeight" placeholder="Example: 70" min="1" step="any">

      <label for="bmiHeight">Height (cm)</label>
      <input type="number" id="bmiHeight" placeholder="Example: 170" min="1" step="any">

      <button id="bmiCalculate" type="button">Calculate BMI</button>
      <button id="bmiClear" type="button" class="clear-calculator-btn">Clear</button>

      <div id="bmiResult" aria-live="polite">
        Your BMI result will appear here.
      </div>
    </div>
  `;

  const weightInput = document.getElementById("bmiWeight");
  const heightInput = document.getElementById("bmiHeight");
  const calculateBMI = document.getElementById("bmiCalculate");
  const clearBMI = document.getElementById("bmiClear");
  const bmiResult = document.getElementById("bmiResult");

  calculateBMI.addEventListener("click", function () {
    const weight = Number(weightInput.value);
    const height = Number(heightInput.value);

    if (
      weightInput.value.trim() === "" ||
      heightInput.value.trim() === "" ||
      weight <= 0 ||
      height <= 0
    ) {
      bmiResult.textContent = "Please enter valid weight and height.";
      return;
    }

    const bmi = weight / ((height / 100) ** 2);

    let category = "";

    if (bmi < 18.5) {
      category = "Underweight";
    } else if (bmi < 25) {
      category = "Normal";
    } else if (bmi < 30) {
      category = "Overweight";
    } else {
      category = "Obese";
    }

    bmiResult.className = `bmi-result ${category.toLowerCase()}`;

bmiResult.innerHTML = `
    <strong>Your BMI: ${bmi.toFixed(1)}</strong>
    <br>
    Category: ${category}
`;
  });

  clearBMI.addEventListener("click", function () {
    weightInput.value = "";
    heightInput.value = "";

    bmiResult.className = "bmi-result";
    bmiResult.textContent = "Your BMI result will appear here.";
});
}


/* KIRAEZ - BMR CALCULATOR */

const bmrCard = document.querySelector('[data-tool="bmr"]');

if (bmrCard) {
  bmrCard.innerHTML = `
    <div class="tool-icon">🔥</div>
    <h3>BMR Calculator</h3>
    <p>Calculate your Basal Metabolic Rate based on age, gender, height and weight.</p>

    <div class="calculator">

      <label for="bmrGender">Gender</label>
      <select id="bmrGender">
        <option value="male">Male</option>
        <option value="female">Female</option>
      </select>

      <label for="bmrAge">Age (years)</label>
      <input type="number" id="bmrAge" placeholder="Example: 30" min="1" step="1">

      <label for="bmrWeight">Weight (kg)</label>
      <input type="number" id="bmrWeight" placeholder="Example: 70" min="0" step="any">

      <label for="bmrHeight">Height (cm)</label>
      <input type="number" id="bmrHeight" placeholder="Example: 170" min="0" step="any">

      <button type="button" id="bmrCalculate">
        Calculate BMR
      </button>

      <button type="button" id="bmrClear" class="clear-calculator-btn">
        Clear
      </button>

      <div id="bmrResult" aria-live="polite">
        Your BMR result will appear here.
      </div>

    </div>
  `;

  const bmrGender = document.getElementById("bmrGender");
  const bmrAge = document.getElementById("bmrAge");
  const bmrWeight = document.getElementById("bmrWeight");
  const bmrHeight = document.getElementById("bmrHeight");
  const bmrCalculate = document.getElementById("bmrCalculate");
  const bmrClear = document.getElementById("bmrClear");
  const bmrResult = document.getElementById("bmrResult");

  bmrCalculate.addEventListener("click", function () {
    const age = Number(bmrAge.value);
    const weight = Number(bmrWeight.value);
    const height = Number(bmrHeight.value);

    if (
      bmrAge.value.trim() === "" ||
      bmrWeight.value.trim() === "" ||
      bmrHeight.value.trim() === "" ||
      !Number.isFinite(age) ||
      !Number.isFinite(weight) ||
      !Number.isFinite(height) ||
      age <= 0 ||
      !Number.isInteger(age) ||
      weight <= 0 ||
      height <= 0
    ) {
      bmrResult.textContent =
        "Please enter valid age, weight and height values.";
      return;
    }

    const bmr = bmrGender.value === "male"
      ? (10 * weight) + (6.25 * height) - (5 * age) + 5
      : (10 * weight) + (6.25 * height) - (5 * age) - 161;

    bmrResult.className = "bmr-result";

    bmrResult.innerHTML = `
      <div class="bmr-summary">
        <div>
          <span>Estimated BMR</span>
          <strong>${bmr.toFixed(2)} kcal/day</strong>
        </div>
      </div>
      <p class="bmr-note">
        This is an estimate of the calories your body uses at rest.
      </p>
    `;
  });

  bmrClear.addEventListener("click", function () {
    bmrGender.value = "male";
    bmrAge.value = "";
    bmrWeight.value = "";
    bmrHeight.value = "";

    bmrResult.className = "";
    bmrResult.textContent = "Your BMR result will appear here.";
  });
}

/* KIRAEZ - BODY FAT CALCULATOR */

const bodyFatCard = document.querySelector('[data-tool="body-fat"]');

if (bodyFatCard) {
  bodyFatCard.innerHTML = `
    <div class="tool-icon">🧍</div>
    <h3>Body Fat Calculator</h3>
    <p>Estimate your body fat percentage using body measurements.</p>

    <div class="calculator">

      <label for="bodyFatGender">Gender</label>
      <select id="bodyFatGender">
        <option value="male">Male</option>
        <option value="female">Female</option>
      </select>

      <label for="bodyFatAge">Age (years)</label>
      <input type="number" id="bodyFatAge" placeholder="Example: 30" min="1" step="1">

      <label for="bodyFatHeight">Height (cm)</label>
      <input type="number" id="bodyFatHeight" placeholder="Example: 170" min="0" step="any">

      <label for="bodyFatNeck">Neck Circumference (cm)</label>
      <input type="number" id="bodyFatNeck" placeholder="Example: 38" min="0" step="any">

      <label for="bodyFatWaist">Waist Circumference (cm)</label>
      <input type="number" id="bodyFatWaist" placeholder="Example: 85" min="0" step="any">

      <div id="bodyFatHipGroup">
        <label for="bodyFatHip">Hip Circumference (cm)</label>
        <input type="number" id="bodyFatHip" placeholder="Example: 95" min="0" step="any">
      </div>

      <button type="button" id="bodyFatCalculate">
        Calculate Body Fat
      </button>

      <button type="button" id="bodyFatClear" class="clear-calculator-btn">
        Clear
      </button>

      <div id="bodyFatResult" class="body-fat-result" aria-live="polite">
        Your body fat result will appear here.
      </div>

    </div>
  `;

  const gender = document.getElementById("bodyFatGender");
  const age = document.getElementById("bodyFatAge");
  const height = document.getElementById("bodyFatHeight");
  const neck = document.getElementById("bodyFatNeck");
  const waist = document.getElementById("bodyFatWaist");
  const hip = document.getElementById("bodyFatHip");
  const hipGroup = document.getElementById("bodyFatHipGroup");
  const calculate = document.getElementById("bodyFatCalculate");
  const clear = document.getElementById("bodyFatClear");
  const result = document.getElementById("bodyFatResult");

  function updateHipField() {
    hipGroup.style.display =
      gender.value === "female" ? "block" : "none";
  }

  gender.addEventListener("change", updateHipField);
  updateHipField();

  calculate.addEventListener("click", function () {
    const a = Number(age.value);
    const h = Number(height.value);
    const n = Number(neck.value);
    const w = Number(waist.value);
    const p = Number(hip.value);

    if (
      age.value.trim() === "" ||
      height.value.trim() === "" ||
      neck.value.trim() === "" ||
      waist.value.trim() === "" ||
      (gender.value === "female" && hip.value.trim() === "") ||
      !Number.isFinite(a) ||
      !Number.isFinite(h) ||
      !Number.isFinite(n) ||
      !Number.isFinite(w) ||
      (gender.value === "female" && !Number.isFinite(p)) ||
      a <= 0 ||
      !Number.isInteger(a) ||
      h <= 0 ||
      n <= 0 ||
      w <= 0 ||
      (gender.value === "female" && p <= 0)
    ) {
      result.textContent = "Please enter valid measurement values.";
      return;
    }

    if (
      (gender.value === "male" && w <= n) ||
      (gender.value === "female" && (w + p) <= n)
    ) {
      result.textContent = "Please check your body measurements.";
      return;
    }

    let bodyFat;

    if (gender.value === "male") {
      bodyFat =
        495 /
        (1.0324 -
          0.19077 * Math.log10(w - n) +
          0.15456 * Math.log10(h)) -
        450;
    } else {
      bodyFat =
        495 /
        (1.29579 -
          0.35004 * Math.log10(w + p - n) +
          0.22100 * Math.log10(h)) -
        450;
    }

    if (!Number.isFinite(bodyFat) || bodyFat < 0 || bodyFat > 75) {
      result.textContent = "Unable to calculate. Please check your measurements.";
      return;
    }

    result.className = "body-fat-result";

    result.innerHTML = `
      <div class="body-fat-summary">
        <div>
          <span>Estimated Body Fat</span>
          <strong>${bodyFat.toFixed(2)}%</strong>
        </div>
      </div>
      <p class="body-fat-note">
        This is an estimate using the U.S. Navy circumference method.
        Actual body fat may vary.
      </p>
    `;
  });

  clear.addEventListener("click", function () {
  gender.value = "male";
  age.value = "";
  height.value = "";
  neck.value = "";
  waist.value = "";
  hip.value = "";

  updateHipField();

  result.className = "body-fat-result";
  result.textContent = "Your body fat result will appear here.";
});
}

/* KIRAEZ - WATER INTAKE CALCULATOR */

const waterCard = document.querySelector('[data-tool="water-intake"]');

if (waterCard) {
  waterCard.innerHTML = `
    <div class="tool-icon">💧</div>
    <h3>Water Intake Calculator</h3>
    <p>Estimate your daily water intake based on your body weight.</p>

    <div class="calculator">

      <label for="waterWeight">Weight (kg)</label>
      <input type="number" id="waterWeight"
        placeholder="Example: 70" min="0" step="any">

      <button type="button" id="waterCalculate">
        Calculate Water Intake
      </button>

      <button type="button" id="waterClear"
        class="clear-calculator-btn">
        Clear
      </button>

      <div id="waterResult" class="water-result" aria-live="polite">
        Your water intake result will appear here.
      </div>

    </div>
  `;

  const weight = document.getElementById("waterWeight");
  const calculate = document.getElementById("waterCalculate");
  const clear = document.getElementById("waterClear");
  const result = document.getElementById("waterResult");

  calculate.addEventListener("click", function () {
    const kg = Number(weight.value);

    if (
      weight.value.trim() === "" ||
      !Number.isFinite(kg) ||
      kg <= 0
    ) {
      result.textContent = "Please enter a valid weight.";
      return;
    }

    const minimum = kg * 30;
    const maximum = kg * 35;

    const minLitres = minimum / 1000;
    const maxLitres = maximum / 1000;

    const minGlasses = Math.round(minimum / 250);
    const maxGlasses = Math.round(maximum / 250);

    result.className = "water-result";

    result.innerHTML = `
      <div class="water-summary">
        <div>
          <span>Estimated Daily Water Intake</span>
          <strong>${minLitres.toFixed(2)} – ${maxLitres.toFixed(2)} L</strong>
        </div>
      </div>

      <p class="water-note">
        Approximately ${minGlasses} – ${maxGlasses} glasses
        (250 ml each).
      </p>

      <p class="water-note">
        This is a general estimate. Actual fluid needs vary
        with activity, climate and health conditions.
      </p>
    `;
  });

  clear.addEventListener("click", function () {
    weight.value = "";
    result.className = "water-result";
    result.textContent = "Your water intake result will appear here.";
  });
}

/* KIRAEZ - MACRONUTRIENT CALCULATOR */

const macroCard = document.querySelector('[data-tool="macronutrient"]');

if (macroCard) {
  macroCard.innerHTML = `
    <div class="tool-icon">🥗</div>
    <h3>Macronutrient Calculator</h3>
    <p>Calculate your daily protein, carbohydrate and fat intake based on your calorie target.</p>

    <div class="calculator">

      <label for="macroCalories">Daily Calories (kcal)</label>
      <input type="number" id="macroCalories"
        placeholder="Example: 2000" min="1" step="any">

      <label for="macroGoal">Goal</label>
      <select id="macroGoal">
        <option value="balanced">Balanced</option>
        <option value="weight-loss">Weight Loss</option>
        <option value="muscle-gain">Muscle Gain</option>
        <option value="custom">Custom Ratio</option>
      </select>

      <div id="macroCustomGroup" style="display:none;">

        <label for="macroProtein">Protein (%)</label>
        <input type="number" id="macroProtein" placeholder="Example: 25" min="0" step="any">

        <label for="macroCarbs">Carbohydrates (%)</label>
        <input type="number" id="macroCarbs" placeholder="Example: 45" min="0" step="any">

        <label for="macroFat">Fat (%)</label>
        <input type="number" id="macroFat" placeholder="Example: 30" min="0" step="any">

      </div>

      <button type="button" id="macroCalculate">
        Calculate Macros
      </button>

      <button type="button" id="macroClear" class="clear-calculator-btn">
        Clear
      </button>

      <div id="macroResult" class="macro-result" aria-live="polite">
        Your macronutrient result will appear here.
      </div>

    </div>
  `;

  const calories = document.getElementById("macroCalories");
  const goal = document.getElementById("macroGoal");
  const customGroup = document.getElementById("macroCustomGroup");
  const proteinInput = document.getElementById("macroProtein");
  const carbsInput = document.getElementById("macroCarbs");
  const fatInput = document.getElementById("macroFat");
  const calculate = document.getElementById("macroCalculate");
  const clear = document.getElementById("macroClear");
  const result = document.getElementById("macroResult");

  function updateCustomFields() {
    customGroup.style.display =
      goal.value === "custom" ? "block" : "none";
  }

  goal.addEventListener("change", updateCustomFields);

  calculate.addEventListener("click", function () {
    const totalCalories = Number(calories.value);

    if (
      calories.value.trim() === "" ||
      !Number.isFinite(totalCalories) ||
      totalCalories <= 0
    ) {
      result.textContent = "Please enter valid daily calories.";
      return;
    }

    let proteinPercent;
    let carbsPercent;
    let fatPercent;

    if (goal.value === "balanced") {
      proteinPercent = 25;
      carbsPercent = 45;
      fatPercent = 30;
    } else if (goal.value === "weight-loss") {
      proteinPercent = 30;
      carbsPercent = 40;
      fatPercent = 30;
    } else if (goal.value === "muscle-gain") {
      proteinPercent = 30;
      carbsPercent = 45;
      fatPercent = 25;
    } else {
      if (
        proteinInput.value.trim() === "" ||
        carbsInput.value.trim() === "" ||
        fatInput.value.trim() === ""
      ) {
        result.textContent = "Please enter all custom percentages.";
        return;
      }

      proteinPercent = Number(proteinInput.value);
      carbsPercent = Number(carbsInput.value);
      fatPercent = Number(fatInput.value);

      if (
        !Number.isFinite(proteinPercent) ||
        !Number.isFinite(carbsPercent) ||
        !Number.isFinite(fatPercent) ||
        proteinPercent < 0 ||
        carbsPercent < 0 ||
        fatPercent < 0 ||
        proteinPercent > 100 ||
        carbsPercent > 100 ||
        fatPercent > 100 ||
        Math.abs(proteinPercent + carbsPercent + fatPercent - 100) > 0.000001
      ) {
        result.textContent = "Custom percentages must total exactly 100%.";
        return;
      }
    }

    const proteinGrams = totalCalories * proteinPercent / 100 / 4;
    const carbsGrams = totalCalories * carbsPercent / 100 / 4;
    const fatGrams = totalCalories * fatPercent / 100 / 9;

    result.className = "macro-result";

    result.innerHTML = `
      <div class="macro-summary">
        <div>
          <span>Daily Calorie Target</span>
          <strong>${totalCalories.toFixed(0)} kcal</strong>
        </div>

        <div>
          <span>Protein (${proteinPercent}%)</span>
          <strong>${proteinGrams.toFixed(1)} g</strong>
        </div>

        <div>
          <span>Carbohydrates (${carbsPercent}%)</span>
          <strong>${carbsGrams.toFixed(1)} g</strong>
        </div>

        <div>
          <span>Fat (${fatPercent}%)</span>
          <strong>${fatGrams.toFixed(1)} g</strong>
        </div>
      </div>

      <p class="macro-note">
        This is a general macronutrient estimate based on your selected ratio.
      </p>
    `;
  });

  clear.addEventListener("click", function () {
    calories.value = "";
    goal.value = "balanced";
    proteinInput.value = "";
    carbsInput.value = "";
    fatInput.value = "";

    updateCustomFields();

    result.className = "macro-result";
    result.textContent = "Your macronutrient result will appear here.";
  });

  updateCustomFields();
}

/* KIRAEZ - BLOOD PRESSURE & PULSE CHECKER */

const bpCard = document.querySelector('[data-tool="blood-pressure"]');

if (bpCard) {
  bpCard.innerHTML = `
    <div class="tool-icon">❤️</div>
    <h3>Blood Pressure & Pulse Checker</h3>
    <p>Check your blood pressure readings and resting pulse rate.</p>

    <div class="calculator">

      <label for="bpSystolic">Systolic (mmHg)</label>
      <input type="number" id="bpSystolic"
        placeholder="Example: 120" min="1" step="1">

      <label for="bpDiastolic">Diastolic (mmHg)</label>
      <input type="number" id="bpDiastolic"
        placeholder="Example: 80" min="1" step="1">

      <label for="bpPulse">Resting Pulse (BPM)</label>
      <input type="number" id="bpPulse"
        placeholder="Example: 72" min="1" step="1">

      <button type="button" id="bpCalculate">
        Check Reading
      </button>

      <button type="button" id="bpClear" class="clear-calculator-btn">
        Clear
      </button>

      <div id="bpResult" class="bp-result" aria-live="polite">
        Your blood pressure and pulse results will appear here.
      </div>

    </div>
  `;

  const systolic = document.getElementById("bpSystolic");
  const diastolic = document.getElementById("bpDiastolic");
  const pulse = document.getElementById("bpPulse");
  const calculate = document.getElementById("bpCalculate");
  const clear = document.getElementById("bpClear");
  const result = document.getElementById("bpResult");

  calculate.addEventListener("click", function () {
    const sys = Number(systolic.value);
    const dia = Number(diastolic.value);
    const bpm = Number(pulse.value);

    if (
      systolic.value.trim() === "" ||
      diastolic.value.trim() === "" ||
      pulse.value.trim() === "" ||
      !Number.isFinite(sys) ||
      !Number.isFinite(dia) ||
      !Number.isFinite(bpm) ||
      !Number.isInteger(sys) ||
      !Number.isInteger(dia) ||
      !Number.isInteger(bpm) ||
      sys <= 0 ||
      dia <= 0 ||
      bpm <= 0
    ) {
      result.textContent = "Please enter valid reading values.";
      return;
    }

    if (
      sys < 50 || sys > 300 ||
      dia < 30 || dia > 200 ||
      bpm < 20 || bpm > 250
    ) {
      result.textContent = "Please check your readings and enter realistic values.";
      return;
    }

    if (sys <= dia) {
      result.textContent = "Systolic must be higher than diastolic.";
      return;
    }

    let bpCategory;

    if (sys >= 140 || dia >= 90) {
      bpCategory = "High Blood Pressure – Stage 2";
    } else if (sys >= 130 || dia >= 80) {
      bpCategory = "High Blood Pressure – Stage 1";
    } else if (sys >= 120 && dia < 80) {
      bpCategory = "Elevated Blood Pressure";
    } else {
      bpCategory = "Normal Blood Pressure";
    }

    const pulseCategory =
      bpm < 60
        ? "Below typical resting range"
        : bpm <= 100
          ? "Within typical resting range"
          : "Above typical resting range";

    result.className = "bp-result";

    result.innerHTML = `
      <div class="bp-summary">
        <span>Blood Pressure Reading</span>
        <strong>${sys}/${dia} mmHg</strong>
        <p>${bpCategory}</p>

        <span>Resting Pulse</span>
        <strong>${bpm} BPM</strong>
        <p>${pulseCategory}</p>
      </div>

      <p class="bp-note">
        This is an informational reading guide, not a medical diagnosis.
        A single measurement cannot confirm a blood pressure condition.
      </p>
    `;
  });

  clear.addEventListener("click", function () {
    systolic.value = "";
    diastolic.value = "";
    pulse.value = "";

    result.className = "bp-result";
    result.textContent =
      "Your blood pressure and pulse results will appear here.";
  });
}




/* KIRAEZ - UNIT CONVERTER 19 CATEGORIES */

const unitCard = document.querySelector('[data-tool="unit-converter"]');

if (unitCard) {
  unitCard.innerHTML = `
    <div class="tool-icon">📏</div>
    <h3>Unit Converter</h3>
    <p>Convert everyday measurement units quickly and easily.</p>

    <div class="calculator">

      <label for="unitTypeSearch">Conversion Type</label>

      <div class="unit-search-wrapper">
        <input
          type="search"
          id="unitTypeSearch"
          placeholder="Search conversion type..."
          autocomplete="off"
        >
        <div id="unitTypeSuggestions" class="unit-type-suggestions"></div>
      </div>

      <label for="unitValue">Enter Value</label>
      <input type="number" id="unitValue"
        placeholder="Example: 100" step="any">

      <label for="unitFrom">From</label>
      <select id="unitFrom"></select>

      <button id="unitSwap" type="button" class="unit-swap-btn">
        ⇅ Swap Units
      </button>

      <label for="unitTo">To</label>
      <select id="unitTo"></select>

      <button id="unitConvert" type="button">Convert</button>
      <button id="unitClear" type="button"
        class="clear-calculator-btn">Clear</button>

      <div id="unitResult" class="unit-result" aria-live="polite">
        Your conversion result will appear here.
      </div>

    </div>
  `;

  const unitTypeSearch = document.getElementById("unitTypeSearch");
  const unitSuggestions = document.getElementById("unitTypeSuggestions");
  const unitValue = document.getElementById("unitValue");
  const unitFrom = document.getElementById("unitFrom");
  const unitTo = document.getElementById("unitTo");
  const unitSwap = document.getElementById("unitSwap");
  const unitConvert = document.getElementById("unitConvert");
  const unitClear = document.getElementById("unitClear");
  const unitResult = document.getElementById("unitResult");

  const unitData = {
    length: {
      name: "Length",
      units: [
        ["mm", "Millimeter", 0.001],
        ["cm", "Centimeter", 0.01],
        ["m", "Meter", 1],
        ["km", "Kilometer", 1000],
        ["inch", "Inch", 0.0254],
        ["ft", "Foot", 0.3048],
        ["yd", "Yard", 0.9144],
        ["mi", "Mile", 1609.344]
      ]
    },

    weight: {
      name: "Weight",
      units: [
        ["mg", "Milligram", 0.000001],
        ["g", "Gram", 0.001],
        ["kg", "Kilogram", 1],
        ["tonne", "Metric Tonne", 1000],
        ["lb", "Pound", 0.45359237],
        ["oz", "Ounce", 0.028349523125]
      ]
    },

    temperature: {
      name: "Temperature",
      units: [
        ["c", "Celsius"],
        ["f", "Fahrenheit"],
        ["k", "Kelvin"]
      ]
    },

    area: {
      name: "Area",
      units: [
        ["mm2", "Square Millimeter", 0.000001],
        ["cm2", "Square Centimeter", 0.0001],
        ["m2", "Square Meter", 1],
        ["km2", "Square Kilometer", 1000000],
        ["ha", "Hectare", 10000],
        ["acre", "Acre", 4046.8564224],
        ["ft2", "Square Foot", 0.09290304]
      ]
    },

    volume: {
      name: "Volume",
      units: [
        ["ml", "Milliliter", 0.001],
        ["l", "Liter", 1],
        ["m3", "Cubic Meter", 1000],
        ["cm3", "Cubic Centimeter", 0.001],
        ["gal", "US Gallon", 3.785411784],
        ["qt", "US Quart", 0.946352946],
        ["cup", "US Cup", 0.2365882365],
        ["floz", "US Fluid Ounce", 0.0295735295625]
      ]
    },

    speed: {
      name: "Speed",
      units: [
        ["ms", "Meter per Second", 1],
        ["kmh", "Kilometer per Hour", 0.2777777778],
        ["mph", "Mile per Hour", 0.44704],
        ["knot", "Knot", 0.5144444444],
        ["fts", "Foot per Second", 0.3048]
      ]
    },

    time: {
      name: "Time",
      units: [
        ["ms", "Millisecond", 0.001],
        ["sec", "Second", 1],
        ["min", "Minute", 60],
        ["hr", "Hour", 3600],
        ["day", "Day", 86400],
        ["week", "Week", 604800],
        ["year", "Year (365 Days)", 31536000]
      ]
    },

    storage: {
      name: "Data Storage",
      units: [
        ["bit", "Bit", 1],
        ["byte", "Byte", 8],
        ["kb", "Kilobyte", 8000],
        ["mb", "Megabyte", 8000000],
        ["gb", "Gigabyte", 8000000000],
        ["tb", "Terabyte", 8000000000000]
      ]
    },

    fuel: {
      name: "Fuel Economy",
      units: [
        ["kml", "Kilometer per Liter"],
        ["mpg", "Miles per US Gallon"],
        ["l100", "Liter per 100 Kilometers"]
      ]
    },

    cooking: {
      name: "Cooking",
      units: [
        ["ml", "Milliliter", 1],
        ["l", "Liter", 1000],
        ["tsp", "Teaspoon (US)", 4.92892159375],
        ["tbsp", "Tablespoon (US)", 14.78676478125],
        ["floz", "Fluid Ounce (US)", 29.5735295625],
        ["cup", "Cup (US)", 236.5882365],
        ["pint", "Pint (US)", 473.176473],
        ["quart", "Quart (US)", 946.352946]
      ]
    },

    energy: {
      name: "Energy",
      units: [
        ["j", "Joule", 1],
        ["kj", "Kilojoule", 1000],
        ["cal", "Calorie", 4.184],
        ["kcal", "Kilocalorie", 4184],
        ["wh", "Watt-hour", 3600],
        ["kwh", "Kilowatt-hour", 3600000],
        ["btu", "British Thermal Unit", 1055.05585262]
      ]
    },

    pressure: {
      name: "Pressure",
      units: [
        ["pa", "Pascal", 1],
        ["kpa", "Kilopascal", 1000],
        ["mpa", "Megapascal", 1000000],
        ["bar", "Bar", 100000],
        ["atm", "Atmosphere", 101325],
        ["psi", "PSI", 6894.757293],
        ["mmhg", "mmHg", 133.322387]
      ]
    },

    power: {
      name: "Power",
      units: [
        ["w", "Watt", 1],
        ["kw", "Kilowatt", 1000],
        ["mw", "Megawatt", 1000000],
        ["hp", "Horsepower", 745.699872],
        ["ps", "Metric Horsepower", 735.49875]
      ]
    },

    angle: {
      name: "Angle",
      units: [
        ["deg", "Degree", 0.017453292519943295],
        ["rad", "Radian", 1],
        ["grad", "Gradian", 0.015707963267949],
        ["turn", "Full Turn", 6.283185307179586]
      ]
    },

    frequency: {
      name: "Frequency",
      units: [
        ["hz", "Hertz", 1],
        ["khz", "Kilohertz", 1000],
        ["mhz", "Megahertz", 1000000],
        ["ghz", "Gigahertz", 1000000000]
      ]
    },

    electricity: {
      name: "Electricity",
      units: [
        ["mv", "Millivolt", 0.001],
        ["v", "Volt", 1],
        ["kv", "Kilovolt", 1000]
      ]
    },

    torque: {
      name: "Torque",
      units: [
        ["nm", "Newton Meter", 1],
        ["knm", "Kilonewton Meter", 1000],
        ["lbft", "Pound-foot", 1.3558179483],
        ["lbin", "Pound-inch", 0.112984829]
      ]
    },

    density: {
      name: "Density",
      units: [
        ["kgm3", "Kilogram per Cubic Meter", 1],
        ["gcm3", "Gram per Cubic Centimeter", 1000],
        ["gml", "Gram per Milliliter", 1000],
        ["kgL", "Kilogram per Liter", 1000],
        ["lbft3", "Pound per Cubic Foot", 16.01846337]
      ]
    },

    light: {
      name: "Light",
      units: [
        ["lux", "Lux", 1],
        ["fc", "Foot-candle", 10.7639104167]
      ]
    }
  };

  let selectedUnitType = "length";

  function resetUnitResult() {
    unitResult.className = "unit-result";
    unitResult.textContent =
      "Your conversion result will appear here.";
  }

  function showUnitSuggestions() {
    const query = unitTypeSearch.value.trim().toLowerCase();

    const matches = Object.entries(unitData)
      .filter(([key, item]) =>
        item.name.toLowerCase().includes(query)
      )
      .slice(0, 19);

    if (!matches.length) {
      unitSuggestions.innerHTML =
        '<div class="unit-no-results">No conversion types found.</div>';
      unitSuggestions.style.display = "block";
      return;
    }

    unitSuggestions.innerHTML = matches.map(([key, item]) => `
      <button
        type="button"
        class="unit-type-option"
        data-unit-type="${key}">
        ${item.name}
      </button>
    `).join("");

    unitSuggestions.style.display = "block";
  }

  function populateUnits() {
    const options = unitData[selectedUnitType].units;

    unitFrom.innerHTML = "";
    unitTo.innerHTML = "";

    options.forEach(function (unit) {
      const optionFrom = document.createElement("option");
      optionFrom.value = unit[0];
      optionFrom.textContent = unit[1];

      const optionTo = document.createElement("option");
      optionTo.value = unit[0];
      optionTo.textContent = unit[1];

      unitFrom.appendChild(optionFrom);
      unitTo.appendChild(optionTo);
    });

    unitFrom.selectedIndex = 0;
    unitTo.selectedIndex = options.length > 1 ? 1 : 0;

    resetUnitResult();
  }

  function convertTemperature(value, from, to) {
    let celsius;

    if (from === "c") celsius = value;
    else if (from === "f") celsius = (value - 32) * 5 / 9;
    else celsius = value - 273.15;

    if (to === "c") return celsius;
    if (to === "f") return celsius * 9 / 5 + 32;
    return celsius + 273.15;
  }

  function convertFuel(value, from, to) {
    let kmPerLiter;

    if (from === "kml") {
      kmPerLiter = value;
    } else if (from === "mpg") {
      kmPerLiter = value * 0.425143707;
    } else {
      if (value === 0) return null;
      kmPerLiter = 100 / value;
    }

    if (to === "kml") return kmPerLiter;
    if (to === "mpg") return kmPerLiter / 0.425143707;

    if (kmPerLiter === 0) return null;
    return 100 / kmPerLiter;
  }

  function getUnitAnswer(value, from, to) {
    if (selectedUnitType === "temperature") {
      if (from === "k" && value < 0) return null;
      if (to === "k") {
        const result = convertTemperature(value, from, to);
        if (result < 0) return null;
        return result;
      }
      return convertTemperature(value, from, to);
    }

    if (selectedUnitType === "fuel") {
      return convertFuel(value, from, to);
    }

    const units = unitData[selectedUnitType].units;
    const fromUnit = units.find(unit => unit[0] === from);
    const toUnit = units.find(unit => unit[0] === to);

    if (!fromUnit || !toUnit) return null;

    return value * fromUnit[2] / toUnit[2];
  }

  unitTypeSearch.addEventListener("focus", showUnitSuggestions);
  unitTypeSearch.addEventListener("input", showUnitSuggestions);

  unitSuggestions.addEventListener("click", function (event) {
    const option = event.target.closest(".unit-type-option");
    if (!option) return;

    selectedUnitType = option.dataset.unitType;
    unitTypeSearch.value = unitData[selectedUnitType].name;
    unitSuggestions.style.display = "none";

    populateUnits();
  });

  document.addEventListener("click", function (event) {
    if (!event.target.closest(".unit-search-wrapper")) {
      unitSuggestions.style.display = "none";
    }
  });

  unitSwap.addEventListener("click", function () {
    const temp = unitFrom.value;
    unitFrom.value = unitTo.value;
    unitTo.value = temp;
    resetUnitResult();
  });

  unitConvert.addEventListener("click", function () {
    const value = Number(unitValue.value);
    const from = unitFrom.value;
    const to = unitTo.value;

    if (unitValue.value.trim() === "" || !Number.isFinite(value)) {
      unitResult.textContent = "Please enter a valid value.";
      return;
    }

    const answer = getUnitAnswer(value, from, to);

    if (answer === null || !Number.isFinite(answer)) {
      unitResult.textContent =
        "Please enter a valid value for this conversion.";
      return;
    }

    const fromName = unitFrom.options[unitFrom.selectedIndex].text;
    const toName = unitTo.options[unitTo.selectedIndex].text;

    unitResult.className = "unit-result";
    unitResult.innerHTML = `
      <strong>
        ${Number(value.toFixed(6))} ${fromName} =
        ${Number(answer.toFixed(6))} ${toName}
      </strong>
    `;
  });

  unitClear.addEventListener("click", function () {
    unitValue.value = "";
    unitFrom.selectedIndex = 0;
    unitTo.selectedIndex = unitTo.options.length > 1 ? 1 : 0;
    resetUnitResult();
  });

  unitTypeSearch.value = "Length";
  populateUnits();
}



/* KIRAEZ - LOAN CALCULATOR */

const loanCard = document.querySelector('[data-tool="loan"]');

if (loanCard) {
  loanCard.innerHTML = `
    <div class="tool-icon">💰</div>
    <h3>Loan Calculator</h3>
    <p>Calculate instalments, interest and loan repayment.</p>

    <div class="calculator">

      <label for="loanAmount">Loan Amount</label>
      <input type="number" id="loanAmount" placeholder="Example: 300000" min="1" step="any">

      <label for="loanRate">Annual Interest Rate (%)</label>
      <input type="number" id="loanRate" placeholder="Example: 4.00" min="0" step="any">

      <label for="loanYears">Loan Tenure (Years)</label>
      <input type="number" id="loanYears" placeholder="Example: 30" min="1" step="1">

      <label for="loanMethod">Interest Method</label>
      <select id="loanMethod">
        <option value="reducing">Reducing Balance</option>
        <option value="flat">Flat Rate</option>
      </select>

      <button id="loanCalculate" type="button">
        Calculate Loan
      </button>

      <button id="loanClear" type="button" class="clear-calculator-btn">
        Clear
      </button>

      <div id="loanResult" aria-live="polite">
        Your loan result will appear here.
      </div>

<button id="showAmortization" type="button">
  Show Amortization Schedule
</button>

<div id="amortizationSection" style="display:none;">
  <h4>Amortization Schedule</h4>
  <div id="amortizationTable"></div>
</div>

<div class="early-settlement">
  <h4>Early Settlement Calculator</h4>

  <label for="settlementMonth">
    Settlement After (Months)
  </label>

  <input
    type="number"
    id="settlementMonth"
    placeholder="Example: 24"
    min="1"
    step="1"
  >

  <button id="calculateSettlement" type="button">
    Calculate Settlement
  </button>

  <div id="settlementResult">
    Your estimated outstanding balance will appear here.
  </div>


<div class="extra-payment-section">
  <h4>Extra Payment Calculator</h4>

  <label for="extraPayment">
    Extra Monthly Payment
  </label>

  <input
    type="number"
    id="extraPayment"
    placeholder="Example: 100"
    min="0"
    step="any"
  >

  <button id="calculateExtra" type="button">
    Calculate Savings
  </button>

  <div id="extraResult">
    Your estimated savings will appear here.
  </div>
</div>


</div>

    </div>
  `;

  const loanAmount = document.getElementById("loanAmount");
  const loanRate = document.getElementById("loanRate");
  const loanYears = document.getElementById("loanYears");
  const loanMethod = document.getElementById("loanMethod");
  const loanCalculate = document.getElementById("loanCalculate");
  const loanClear = document.getElementById("loanClear");
  const loanResult = document.getElementById("loanResult");

  loanCalculate.addEventListener("click", function () {
    const principal = Number(loanAmount.value);
    const annualRate = Number(loanRate.value);
    const years = Number(loanYears.value);

    if (
      loanAmount.value.trim() === "" ||
      loanRate.value.trim() === "" ||
      loanYears.value.trim() === "" ||
      !Number.isFinite(principal) ||
      !Number.isFinite(annualRate) ||
      !Number.isFinite(years) ||
      principal <= 0 ||
      annualRate < 0 ||
      years <= 0 ||
      !Number.isInteger(years)
    ) {
      loanResult.textContent = "Please enter valid loan details.";
      return;
    }

    const months = years * 12;
    const monthlyRate = annualRate / 100 / 12;

    let monthlyPayment;
    let totalRepayment;

    if (loanMethod.value === "flat") {
      const totalInterest = principal * (annualRate / 100) * years;
      totalRepayment = principal + totalInterest;
      monthlyPayment = totalRepayment / months;
    } else {
      if (monthlyRate === 0) {
        monthlyPayment = principal / months;
      } else {
        monthlyPayment =
          principal * monthlyRate /
          (1 - Math.pow(1 + monthlyRate, -months));
      }

      totalRepayment = monthlyPayment * months;
    }

    const totalInterest = totalRepayment - principal;

    loanResult.className = "loan-result";
    loanResult.innerHTML = `
      <strong>Monthly Instalment: ${monthlyPayment.toFixed(2)}</strong>
      <br><br>
      Total Interest: ${totalInterest.toFixed(2)}
      <br>
      Total Repayment: ${totalRepayment.toFixed(2)}
      <br>
      Loan Tenure: ${months} months
    `;
  });

  
loanClear.addEventListener("click", function () {
  // Clear basic loan inputs
  loanAmount.value = "";
  loanRate.value = "";
  loanYears.value = "";
  loanMethod.value = "reducing";

  // Clear basic loan result
  loanResult.className = "";
  loanResult.textContent = "Your loan result will appear here.";

  // Clear early settlement
  settlementMonth.value = "";
  settlementResult.className = "";
  settlementResult.textContent =
    "Your estimated outstanding balance will appear here.";

  // Clear extra payment
  extraPayment.value = "";
  extraResult.className = "";
  extraResult.textContent =
    "Your estimated savings will appear here.";

  // Hide and clear amortization schedule
  amortizationTable.innerHTML = "";
  amortizationSection.style.display = "none";
  showAmortization.textContent = "Show Amortization Schedule";
});



  const showAmortization = document.getElementById("showAmortization");
  const amortizationSection = document.getElementById("amortizationSection");
  const amortizationTable = document.getElementById("amortizationTable");

  showAmortization.addEventListener("click", function () {
if (amortizationSection.style.display === "block") {
  amortizationSection.style.display = "none";
  showAmortization.textContent = "Show Amortization Schedule";
  return;
}

    const principal = Number(loanAmount.value);
    const annualRate = Number(loanRate.value);
    const years = Number(loanYears.value);

    if (
      !loanAmount.value.trim() ||
      !loanRate.value.trim() ||
      !loanYears.value.trim() ||
      principal <= 0 ||
      annualRate < 0 ||
      years <= 0 ||
      !Number.isInteger(years)
    ) {
      loanResult.textContent = "Please calculate a valid loan first.";
      return;
    }

    const months = years * 12;
    const monthlyRate = annualRate / 100 / 12;
    const flat = loanMethod.value === "flat";

    let payment;
    if (flat) {
      payment = (
        principal + principal * (annualRate / 100) * years
      ) / months;
    } else if (monthlyRate === 0) {
      payment = principal / months;
    } else {
      payment = principal * monthlyRate /
        (1 - Math.pow(1 + monthlyRate, -months));
    }

    let balance = principal;
    let rows = `
      <div class="amortization-scroll">
      <table class="amortization-table">
        <thead>
          <tr>
            <th>Month</th>
            <th>Payment</th>
            <th>Principal</th>
            <th>Interest</th>
            <th>Balance</th>
          </tr>
        </thead>
        <tbody>
    `;

    for (let month = 1; month <= months; month++) {
      let interest;
      let principalPaid;

      if (flat) {
        interest = principal * (annualRate / 100) / 12;
        principalPaid = principal / months;
      } else {
        interest = balance * monthlyRate;
        principalPaid = payment - interest;
      }

      if (month === months || principalPaid > balance) {
        principalPaid = balance;
      }

      balance = Math.max(0, balance - principalPaid);

      const actualPayment = principalPaid + interest;

      rows += `
        <tr>
          <td>${month}</td>
          <td>${actualPayment.toFixed(2)}</td>
          <td>${principalPaid.toFixed(2)}</td>
          <td>${interest.toFixed(2)}</td>
          <td>${balance.toFixed(2)}</td>
        </tr>
      `;
    }

    rows += `
        </tbody>
      </table>
      </div>
    `;

    amortizationTable.innerHTML = rows;
    amortizationSection.style.display = "block";
    showAmortization.textContent = "Hide Amortization Schedule";
  });

  
  const settlementMonth = document.getElementById("settlementMonth");
  const calculateSettlement = document.getElementById("calculateSettlement");
  const settlementResult = document.getElementById("settlementResult");

  calculateSettlement.addEventListener("click", function () {
    const principal = Number(loanAmount.value);
    const annualRate = Number(loanRate.value);
    const years = Number(loanYears.value);
    const month = Number(settlementMonth.value);

    if (
      !loanAmount.value.trim() ||
      !loanRate.value.trim() ||
      !loanYears.value.trim() ||
      !settlementMonth.value.trim() ||
      !Number.isFinite(principal) ||
      !Number.isFinite(annualRate) ||
      !Number.isFinite(years) ||
      !Number.isInteger(month) ||
      principal <= 0 ||
      annualRate < 0 ||
      years <= 0 ||
      !Number.isInteger(years) ||
      month < 1 ||
      month > years * 12
    ) {
      settlementResult.textContent =
        "Please enter valid loan details and settlement month.";
      return;
    }

    const months = years * 12;
    const monthlyRate = annualRate / 100 / 12;
    const flat = loanMethod.value === "flat";

    let balance = principal;

    if (flat) {
      balance = principal * (1 - month / months);
    } else {
      let payment;

      if (monthlyRate === 0) {
        payment = principal / months;
      } else {
        payment = principal * monthlyRate /
          (1 - Math.pow(1 + monthlyRate, -months));
      }

      for (let i = 1; i <= month; i++) {
        const interest = balance * monthlyRate;
        const principalPaid = Math.min(balance, payment - interest);
        balance = Math.max(0, balance - principalPaid);
      }
    }

    balance = Math.max(0, balance);

    settlementResult.className = "loan-result";
    settlementResult.innerHTML = `
      <strong>Estimated Outstanding Balance</strong>
      <br>
      ${balance.toFixed(2)}
      <br><br>
      Settlement After: ${month} months
    `;
  });


  const extraPayment = document.getElementById("extraPayment");
  const calculateExtra = document.getElementById("calculateExtra");
  const extraResult = document.getElementById("extraResult");

  calculateExtra.addEventListener("click", function () {
    const principal = Number(loanAmount.value);
    const annualRate = Number(loanRate.value);
    const years = Number(loanYears.value);
    const extra = Number(extraPayment.value);

    if (
      loanMethod.value !== "reducing"
    ) {
      extraResult.textContent =
        "Extra Payment calculation currently supports Reducing Balance only.";
      return;
    }

    if (
      !loanAmount.value.trim() ||
      !loanRate.value.trim() ||
      !loanYears.value.trim() ||
      !extraPayment.value.trim() ||
      !Number.isFinite(principal) ||
      !Number.isFinite(annualRate) ||
      !Number.isFinite(years) ||
      !Number.isFinite(extra) ||
      principal <= 0 ||
      annualRate < 0 ||
      years <= 0 ||
      !Number.isInteger(years) ||
      extra <= 0
    ) {
      extraResult.textContent =
        "Please enter valid loan details and an extra payment above zero.";
      return;
    }

    const months = years * 12;
    const rate = annualRate / 100 / 12;

    let regularPayment;

    if (rate === 0) {
      regularPayment = principal / months;
    } else {
      regularPayment = principal * rate /
        (1 - Math.pow(1 + rate, -months));
    }

    // Original loan simulation
    let originalBalance = principal;
    let originalInterest = 0;
    let originalMonths = 0;

    while (originalBalance > 0.005 && originalMonths < 10000) {
      const interest = originalBalance * rate;
      originalInterest += interest;

      const principalPaid = Math.min(
        originalBalance,
        regularPayment - interest
      );

      originalBalance = Math.max(
        0,
        originalBalance - principalPaid
      );

      originalMonths++;
    }

    // Extra payment simulation
    let newBalance = principal;
    let newInterest = 0;
    let newMonths = 0;

    while (newBalance > 0.005 && newMonths < 10000) {
      const interest = newBalance * rate;
      newInterest += interest;

      const principalPaid = Math.min(
        newBalance,
        regularPayment + extra - interest
      );

      newBalance = Math.max(
        0,
        newBalance - principalPaid
      );

      newMonths++;
    }

    const interestSaved = originalInterest - newInterest;
    const monthsSaved = originalMonths - newMonths;

    extraResult.className = "loan-result";
    extraResult.innerHTML = `
      <strong>Extra Monthly Payment: ${extra.toFixed(2)}</strong>
      <br><br>
      Original Loan Period: ${originalMonths} months
      <br>
      New Loan Period: ${newMonths} months
      <br>
      Months Saved: ${monthsSaved}
      <br><br>
      <strong>Interest Saved: ${interestSaved.toFixed(2)}</strong>
    `;
  });


}


/* KIRAEZ - COMPOUND INTEREST CALCULATOR */

const compoundInterestCard = document.querySelector(
  '[data-tool="compound-interest"]'
);

if (compoundInterestCard) {
  compoundInterestCard.innerHTML = `
    <div class="tool-icon">📈</div>
    <h3>Compound Interest Calculator</h3>
    <p>Calculate investment growth with compound interest and regular contributions.</p>

    <div class="calculator">

      <label for="compoundInitial">Initial Investment</label>
      <input type="number" id="compoundInitial" placeholder="Example: 10000" min="0" step="any">

      <label for="compoundMonthly">Monthly Contribution</label>
      <input type="number" id="compoundMonthly" placeholder="Example: 500" min="0" step="any">

      <label for="compoundRate">Annual Interest Rate (%)</label>
      <input type="number" id="compoundRate" placeholder="Example: 5" min="0" step="any">

      <label for="compoundYears">Investment Period (Years)</label>
      <input type="number" id="compoundYears" placeholder="Example: 10" min="1" step="1">

      <label for="compoundFrequency">Compound Frequency</label>
      <select id="compoundFrequency">
        <option value="1">Annually</option>
        <option value="2">Semi-annually</option>
        <option value="4">Quarterly</option>
        <option value="12" selected>Monthly</option>
        <option value="365">Daily</option>
      </select>

      <button type="button" id="compoundCalculate">
        Calculate Compound Interest
      </button>

      <button type="button" id="compoundClear" class="clear-calculator-btn">
        Clear
      </button>

      <div id="compoundResult" aria-live="polite">
        Your compound interest result will appear here.
      </div>

    </div>
  `;

  const compoundInitial = document.getElementById("compoundInitial");
  const compoundMonthly = document.getElementById("compoundMonthly");
  const compoundRate = document.getElementById("compoundRate");
  const compoundYears = document.getElementById("compoundYears");
  const compoundFrequency = document.getElementById("compoundFrequency");
  const compoundCalculate = document.getElementById("compoundCalculate");
  const compoundClear = document.getElementById("compoundClear");
  const compoundResult = document.getElementById("compoundResult");

  compoundCalculate.addEventListener("click", function () {
    const initial = Number(compoundInitial.value);
    const monthly = Number(compoundMonthly.value);
    const annualRate = Number(compoundRate.value);
    const years = Number(compoundYears.value);
    const frequency = Number(compoundFrequency.value);

    if (
      compoundInitial.value.trim() === "" ||
      compoundMonthly.value.trim() === "" ||
      compoundRate.value.trim() === "" ||
      compoundYears.value.trim() === "" ||
      !Number.isFinite(initial) ||
      !Number.isFinite(monthly) ||
      !Number.isFinite(annualRate) ||
      !Number.isFinite(years) ||
      initial < 0 ||
      monthly < 0 ||
      annualRate < 0 ||
      years <= 0 ||
      !Number.isInteger(years)
    ) {
      compoundResult.textContent =
        "Please enter valid investment details.";
      return;
    }

    const totalMonths = years * 12;
    const monthlyRate = annualRate === 0
      ? 0
      : Math.pow(
          1 + annualRate / 100 / frequency,
          frequency / 12
        ) - 1;

    let balance = initial;

    for (let month = 1; month <= totalMonths; month++) {
      balance = balance * (1 + monthlyRate);
      balance += monthly;
    }

    const totalContributions = initial + monthly * totalMonths;
    const interestEarned = balance - totalContributions;

    compoundResult.className = "compound-result";

    compoundResult.innerHTML = `
      <div class="compound-summary">
        <div>
          <span>Total Investment</span>
          <strong>${totalContributions.toFixed(2)}</strong>
        </div>

        <div>
          <span>Interest Earned</span>
          <strong>${interestEarned.toFixed(2)}</strong>
        </div>

        <div class="compound-final">
          <span>Final Balance</span>
          <strong>${balance.toFixed(2)}</strong>
        </div>
      </div>
      <small>Monthly contributions are added at the end of each month.</small>
    `;
  });

  compoundClear.addEventListener("click", function () {
    compoundInitial.value = "";
    compoundMonthly.value = "";
    compoundRate.value = "";
    compoundYears.value = "";
    compoundFrequency.value = "12";

    compoundResult.className = "";
    compoundResult.textContent =
      "Your compound interest result will appear here.";
  });
}


/* KIRAEZ - PROFIT MARGIN CALCULATOR */

const profitMarginCard = document.querySelector(
  '[data-tool="profit-margin"]'
);

if (profitMarginCard) {
  profitMarginCard.innerHTML = `
    <div class="tool-icon">💹</div>
    <h3>Profit Margin Calculator</h3>
    <p>Calculate profit, profit margin and markup based on cost and selling price.</p>

    <div class="calculator">

      <label for="profitCost">Cost Price</label>
      <input type="number" id="profitCost" placeholder="Example: 60" min="0" step="any">

      <label for="profitSelling">Selling Price</label>
      <input type="number" id="profitSelling" placeholder="Example: 100" min="0" step="any">

      <button type="button" id="profitCalculate">
        Calculate Profit Margin
      </button>

      <button type="button" id="profitClear" class="clear-calculator-btn">
        Clear
      </button>

      <div id="profitResult" aria-live="polite">
        Your profit margin result will appear here.
      </div>

    </div>
  `;

  const profitCost = document.getElementById("profitCost");
  const profitSelling = document.getElementById("profitSelling");
  const profitCalculate = document.getElementById("profitCalculate");
  const profitClear = document.getElementById("profitClear");
  const profitResult = document.getElementById("profitResult");

  profitCalculate.addEventListener("click", function () {
    const cost = Number(profitCost.value);
    const selling = Number(profitSelling.value);

    if (
      profitCost.value.trim() === "" ||
      profitSelling.value.trim() === "" ||
      !Number.isFinite(cost) ||
      !Number.isFinite(selling) ||
      cost < 0 ||
      selling < 0
    ) {
      profitResult.textContent =
        "Please enter valid cost and selling prices.";
      return;
    }

    const profit = selling - cost;

    const profitMargin = selling > 0
      ? (profit / selling) * 100
      : null;

    const markup = cost > 0
      ? (profit / cost) * 100
      : null;

    const profitLabel = profit >= 0
      ? "Profit Amount"
      : "Loss Amount";

    profitResult.className = "profit-result";

    profitResult.innerHTML = `
      <div class="profit-summary">

        <div>
          <span>Cost Price</span>
          <strong>${cost.toFixed(2)}</strong>
        </div>

        <div>
          <span>Selling Price</span>
          <strong>${selling.toFixed(2)}</strong>
        </div>

        <div>
          <span>${profitLabel}</span>
          <strong>${Math.abs(profit).toFixed(2)}</strong>
        </div>

        <div>
          <span>Profit Margin</span>
          <strong>${profitMargin === null
            ? "N/A"
            : profitMargin.toFixed(2) + "%"}</strong>
        </div>

        <div>
          <span>Markup</span>
          <strong>${markup === null
            ? "N/A"
            : markup.toFixed(2) + "%"}</strong>
        </div>

      </div>
    `;
  });

  profitClear.addEventListener("click", function () {
    profitCost.value = "";
    profitSelling.value = "";

    profitResult.className = "";
    profitResult.textContent =
      "Your profit margin result will appear here.";
  });
}

/* KIRAEZ - BREAK-EVEN CALCULATOR */

const breakEvenCard = document.querySelector(
  '[data-tool="break-even"]'
);

if (breakEvenCard) {
  breakEvenCard.innerHTML = `
    <div class="tool-icon">📊</div>
    <h3>Break-Even Calculator</h3>
    <p>Calculate the sales volume and revenue needed to break even.</p>

    <div class="calculator">

      <label for="breakFixed">Fixed Costs</label>
      <input type="number" id="breakFixed" placeholder="Example: 5000" min="0" step="any">

      <label for="breakSelling">Selling Price per Unit</label>
      <input type="number" id="breakSelling" placeholder="Example: 100" min="0" step="any">

      <label for="breakVariable">Variable Cost per Unit</label>
      <input type="number" id="breakVariable" placeholder="Example: 60" min="0" step="any">

      <button type="button" id="breakCalculate">
        Calculate Break-Even
      </button>

      <button type="button" id="breakClear" class="clear-calculator-btn">
        Clear
      </button>

      <div id="breakResult" aria-live="polite">
        Your break-even result will appear here.
      </div>

    </div>
  `;

  const breakFixed = document.getElementById("breakFixed");
  const breakSelling = document.getElementById("breakSelling");
  const breakVariable = document.getElementById("breakVariable");
  const breakCalculate = document.getElementById("breakCalculate");
  const breakClear = document.getElementById("breakClear");
  const breakResult = document.getElementById("breakResult");

  breakCalculate.addEventListener("click", function () {
    const fixed = Number(breakFixed.value);
    const selling = Number(breakSelling.value);
    const variable = Number(breakVariable.value);

    if (
      breakFixed.value.trim() === "" ||
      breakSelling.value.trim() === "" ||
      breakVariable.value.trim() === "" ||
      !Number.isFinite(fixed) ||
      !Number.isFinite(selling) ||
      !Number.isFinite(variable) ||
      fixed < 0 ||
      selling < 0 ||
      variable < 0
    ) {
      breakResult.textContent =
        "Please enter valid values. Negative values are not allowed.";
      return;
    }

    if (selling <= variable) {
      breakResult.textContent =
        "Break-even cannot be reached. Selling price must be higher than variable cost.";
      return;
    }

    const contribution = selling - variable;
    const exactUnits = fixed / contribution;
    const breakEvenUnits = Math.ceil(exactUnits);
    const breakEvenRevenue = breakEvenUnits * selling;

    breakResult.className = "break-even-result";

    breakResult.innerHTML = `
      <div class="break-even-summary">

        <div>
          <span>Contribution per Unit</span>
          <strong>${contribution.toFixed(2)}</strong>
        </div>

        <div>
          <span>Break-Even Units</span>
          <strong>${breakEvenUnits.toLocaleString("en-US")}</strong>
        </div>

        <div>
          <span>Break-Even Sales Revenue</span>
          <strong>${breakEvenRevenue.toFixed(2)}</strong>
        </div>

      </div>
    `;
  });

  breakClear.addEventListener("click", function () {
    breakFixed.value = "";
    breakSelling.value = "";
    breakVariable.value = "";

    breakResult.className = "";
    breakResult.textContent =
      "Your break-even result will appear here.";
  });
}


/* KIRAEZ - SALES TAX CALCULATOR */

const salesTaxCard = document.querySelector(
  '[data-tool="sales-tax"]'
);

if (salesTaxCard) {
  salesTaxCard.innerHTML = `
    <div class="tool-icon">🧾</div>
    <h3>Sales Tax Calculator</h3>
    <p>Calculate sales tax, final price and price before tax.</p>

    <div class="calculator">

      <label for="salesTaxMode">Calculation Mode</label>
      <select id="salesTaxMode">
        <option value="add">Add Tax</option>
        <option value="remove">Remove Tax</option>
      </select>

      <label for="salesTaxPrice" id="salesTaxPriceLabel">
        Original Price
      </label>
      <input
        type="number"
        id="salesTaxPrice"
        placeholder="Example: 100"
        min="0"
        step="any"
      >

      <label for="salesTaxRate">Tax Rate (%)</label>
      <input
        type="number"
        id="salesTaxRate"
        placeholder="Example: 10"
        min="0"
        step="any"
      >

      <button type="button" id="salesTaxCalculate">
        Calculate Sales Tax
      </button>

      <button type="button" id="salesTaxClear" class="clear-calculator-btn">
        Clear
      </button>

      <div id="salesTaxResult" aria-live="polite">
        Your sales tax result will appear here.
      </div>

    </div>
  `;

  const salesTaxMode = document.getElementById("salesTaxMode");
  const salesTaxPrice = document.getElementById("salesTaxPrice");
  const salesTaxRate = document.getElementById("salesTaxRate");
  const salesTaxPriceLabel = document.getElementById("salesTaxPriceLabel");
  const salesTaxCalculate = document.getElementById("salesTaxCalculate");
  const salesTaxClear = document.getElementById("salesTaxClear");
  const salesTaxResult = document.getElementById("salesTaxResult");

  salesTaxMode.addEventListener("change", function () {
    salesTaxPriceLabel.textContent =
      salesTaxMode.value === "add"
        ? "Original Price"
        : "Final Price Including Tax";

    salesTaxPrice.placeholder =
      salesTaxMode.value === "add"
        ? "Example: 100"
        : "Example: 110";

    salesTaxResult.className = "";
    salesTaxResult.textContent =
      "Your sales tax result will appear here.";
  });

  salesTaxCalculate.addEventListener("click", function () {
    const price = Number(salesTaxPrice.value);
    const rate = Number(salesTaxRate.value);

    if (
      salesTaxPrice.value.trim() === "" ||
      salesTaxRate.value.trim() === "" ||
      !Number.isFinite(price) ||
      !Number.isFinite(rate) ||
      price < 0 ||
      rate < 0
    ) {
      salesTaxResult.textContent =
        "Please enter valid price and tax rate. Negative values are not allowed.";
      return;
    }

    let taxAmount;
    let finalPrice;
    let priceBeforeTax;

    if (salesTaxMode.value === "add") {
      priceBeforeTax = price;
      taxAmount = price * rate / 100;
      finalPrice = price + taxAmount;
    } else {
      finalPrice = price;
      priceBeforeTax = price / (1 + rate / 100);
      taxAmount = finalPrice - priceBeforeTax;
    }

    salesTaxResult.className = "sales-tax-result";

    salesTaxResult.innerHTML = `
      <div class="sales-tax-summary">

        <div>
          <span>Price Before Tax</span>
          <strong>${priceBeforeTax.toFixed(2)}</strong>
        </div>

        <div>
          <span>Tax Rate</span>
          <strong>${rate.toFixed(2)}%</strong>
        </div>

        <div>
          <span>Tax Amount</span>
          <strong>${taxAmount.toFixed(2)}</strong>
        </div>

        <div>
          <span>Final Price Including Tax</span>
          <strong>${finalPrice.toFixed(2)}</strong>
        </div>

      </div>
    `;
  });

  salesTaxClear.addEventListener("click", function () {
    salesTaxMode.value = "add";
    salesTaxPrice.value = "";
    salesTaxRate.value = "";

    salesTaxPriceLabel.textContent = "Original Price";
    salesTaxPrice.placeholder = "Example: 100";

    salesTaxResult.className = "";
    salesTaxResult.textContent =
      "Your sales tax result will appear here.";
  });
}



// Scientific Calculator
const scientificCard = document.querySelector('[data-tool="scientific"]');

if (scientificCard) {
    scientificCard.innerHTML = `
        <div class="tool-icon">🧮</div>
<h3>Scientific Calculator</h3>
<p>Perform advanced mathematical calculations using trigonometry, logarithms, powers, factorials and more.</p>

<div class="scientific-calculator">

            <input
    type="text"
    id="scientificDisplay"
    placeholder="0"
    readonly
>

<div class="angle-mode-label" id="angleModeLabel">
    Angle Mode: DEG
</div>

            <div class="scientific-buttons">
    <button data-value="DEG">DEG</button>
    <button data-value="RAD">RAD</button>
    <button data-value="AC">AC</button>
    <button data-value="DEL">DEL</button>

    <button data-value="sin(">sin</button>
    <button data-value="cos(">cos</button>
    <button data-value="tan(">tan</button>
    <button data-value="sqrt(">√</button>

    <button data-value="log(">log</button>
    <button data-value="ln(">ln</button>
    <button data-value="^2">x²</button>
    <button data-value="^">xʸ</button>

<button data-value="/">a/b</button>
<button data-value="!">n!</button>
<button data-value="nPr">nPr</button>
<button data-value="nCr">nCr</button>

    <button data-value="π">π</button>
    <button data-value="e">e</button>
    <button data-value="(">(</button>
    <button data-value=")">)</button>

    <button data-value="7">7</button>
    <button data-value="8">8</button>
    <button data-value="9">9</button>
    <button data-value="/">÷</button>

    <button data-value="4">4</button>
    <button data-value="5">5</button>
    <button data-value="6">6</button>
    <button data-value="*">×</button>

    <button data-value="1">1</button>
    <button data-value="2">2</button>
    <button data-value="3">3</button>
    <button data-value="-">−</button>

    <button data-value="0">0</button>
    <button data-value=".">.</button>
    <button data-value="=">=</button>
    <button data-value="+">+</button>
</div>
        </div>
    `;
}


const scientificDisplay = document.getElementById("scientificDisplay");
const scientificButtons = document.querySelector(".scientific-buttons");

let scientificMode = "DEG";

const angleModeLabel = document.getElementById("angleModeLabel");

const degreeButton = document.querySelector('[data-value="DEG"]');
const radianButton = document.querySelector('[data-value="RAD"]');

function updateAngleMode() {
    angleModeLabel.textContent = `Angle Mode: ${scientificMode}`;

    degreeButton.classList.toggle("active", scientificMode === "DEG");
    radianButton.classList.toggle("active", scientificMode === "RAD");
}

updateAngleMode();

if (scientificDisplay && scientificButtons) {

    scientificButtons.addEventListener("click", function (event) {
        const button = event.target.closest("button");
        if (!button) return;

        const value = button.dataset.value;

        if (value === "DEG" || value === "RAD") {
    scientificMode = value;
    updateAngleMode();
    return;
}

        if (value === "AC") {
            scientificDisplay.value = "";
            return;
        }

        if (value === "DEL") {
            scientificDisplay.value =
                scientificDisplay.value.slice(0, -1);
            return;
        }

        if (value === "=") {
            try {
                const result = calculateScientific(
                    scientificDisplay.value
                );

                const cleanResult = Math.abs(result) < 1e-10
    ? 0
    : result;

scientificDisplay.value = Number(
    cleanResult.toPrecision(12)
).toString();

            } catch (error) {
                scientificDisplay.value = "Error";
            }

            return;
        }

        if (scientificDisplay.value === "Error") {
            scientificDisplay.value = "";
        }

        
if (value === "nPr" || value === "nCr") {
    const symbol = value === "nPr" ? "P" : "C";

    scientificDisplay.value += symbol;

    const newPosition = scientificDisplay.value.length;
    scientificDisplay.focus();
    scientificDisplay.setSelectionRange(newPosition, newPosition);
}


else {
    const scientificFunctions = [
    "sin(", "cos(", "tan(", "sqrt(", "log(", "ln("
];

if (scientificFunctions.includes(value)) {
    scientificDisplay.value += value + ")";

    const cursorPosition = scientificDisplay.value.length - 1;
    scientificDisplay.focus();
    scientificDisplay.setSelectionRange(cursorPosition, cursorPosition);

} else {
    const start = scientificDisplay.selectionStart;
    const end = scientificDisplay.selectionEnd;

    const currentValue = scientificDisplay.value;

    scientificDisplay.value =
        currentValue.slice(0, start) +
        value +
        currentValue.slice(end);

    const newPosition = start + value.length;

    scientificDisplay.focus();
    scientificDisplay.setSelectionRange(
        newPosition,
        newPosition
    );
}
}
    });
}

function calculateScientific(expression) {

    const tokens = expression.match(
        /(?:\d+\.?\d*|\.\d+)|nPr|nCr|P|C|sin|cos|tan|sqrt|log|ln|[a-zA-Z]+|π|[+\-*/^!()]/g
    );

    if (!tokens || tokens.join("") !== expression.replace(/\s+/g, "")) {
        throw new Error("Invalid expression");
    }

    let position = 0;

    function current() {
        return tokens[position];
    }

    function factorial(n) {
        if (!Number.isInteger(n) || n < 0 || n > 170) {
            throw new Error("Invalid factorial");
        }

        let result = 1;

        for (let i = 2; i <= n; i++) {
            result *= i;
        }

        return result;
    }

    function parseExpression() {
        let result = parseTerm();

        while (current() === "+" || current() === "-") {
            const operator = tokens[position++];
            const next = parseTerm();

            result = operator === "+"
                ? result + next
                : result - next;
        }

        return result;
    }

    function parseTerm() {
        let result = parseUnary();

        while (
    current() === "*" ||
    current() === "/" ||
    current() === "nPr" ||
    current() === "nCr" ||
    current() === "P" ||
    current() === "C"
) {
            const operator = tokens[position++];
            const next = parseUnary();

            if (operator === "*") {
                result *= next;
            } else if (operator === "/") {
                if (next === 0) throw new Error("Division by zero");
                result /= next;
            } else {
                if (
                    !Number.isInteger(result) ||
                    !Number.isInteger(next) ||
                    result < 0 ||
                    next < 0 ||
                    next > result
                ) {
                    throw new Error("Invalid nPr/nCr");
                }

                result = (operator === "nPr" || operator === "P")
    ? factorial(result) / factorial(result - next)
    : factorial(result) /
      (factorial(next) * factorial(result - next));
            }
        }

        return result;
    }

    function parseUnary() {
        if (current() === "+") {
            position++;
            return parseUnary();
        }

        if (current() === "-") {
            position++;
            return -parseUnary();
        }

        return parsePower();
    }

    function parsePower() {
        let result = parsePrimary();

        while (current() === "!") {
            position++;
            result = factorial(result);
        }

        if (current() === "^") {
            position++;
            result = Math.pow(result, parseUnary());
        }

        return result;
    }

    function parsePrimary() {
        const token = current();

        if (token === "(") {
            position++;
            const result = parseExpression();

            if (current() !== ")") {
                throw new Error("Missing bracket");
            }

            position++;
            return result;
        }

        if (token === "π") {
            position++;
            return Math.PI;
        }

        if (token === "e") {
            position++;
            return Math.E;
        }

        if (/^(?:\d+\.?\d*|\.\d+)$/.test(token || "")) {
            position++;
            return Number(token);
        }

        if (
            ["sin", "cos", "tan", "sqrt", "log", "ln"].includes(token)
        ) {
            position++;

            if (current() !== "(") {
                throw new Error("Missing bracket");
            }

            position++;
            const value = parseExpression();

            if (current() !== ")") {
                throw new Error("Missing bracket");
            }

            position++;

            switch (token) {
                case "sqrt":
                    return Math.sqrt(value);
                case "sin":
                    return Math.sin(
                        scientificMode === "DEG"
                            ? value * Math.PI / 180 : value
                    );
                case "cos":
                    return Math.cos(
                        scientificMode === "DEG"
                            ? value * Math.PI / 180 : value
                    );
                case "tan":
                    return Math.tan(
                        scientificMode === "DEG"
                            ? value * Math.PI / 180 : value
                    );
                case "log":
                    return Math.log10(value);
                case "ln":
                    return Math.log(value);
            }
        }

        throw new Error("Invalid expression");
    }

    const result = parseExpression();

    if (position !== tokens.length || !Number.isFinite(result)) {
        throw new Error("Invalid calculation");
    }

    return result;
}
// Back to Top Button
const backToTopButton = document.getElementById("backToTop");

window.addEventListener("scroll", function () {
    if (window.scrollY > 300) {
        backToTopButton.classList.add("show");
    } else {
        backToTopButton.classList.remove("show");
    }
});

backToTopButton.addEventListener("click", function () {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});


// KIRAEZ - Absolute Value Function Analyzer

const absoluteValueCard = document.querySelector(
    '[data-tool="absolute-value"]'
);

if (absoluteValueCard) {
    absoluteValueCard.innerHTML = `
        <div class="tool-icon">|x|</div>
        <h3>Absolute Value Function Analyzer</h3>
        <p>Analyze absolute value functions, including vertex, domain, range, intercepts and graph.</p>

        <div class="calculator">

            <label for="absoluteFunction">Function</label>
            <input
                type="text"
                id="absoluteFunction"
                placeholder="Example: 2|x - 3| + 4"
            >

            <label for="absoluteAnalysisType">Analysis Type</label>
            <select id="absoluteAnalysisType">
                <option value="vertex">Vertex</option>
                <option value="axis">Axis of Symmetry</option>
                <option value="domain">Domain</option>
                <option value="range">Range</option>
                <option value="xintercept">X-Intercept</option>
                <option value="yintercept">Y-Intercept</option>
                <option value="minimum">Minimum</option>
                <option value="maximum">Maximum</option>
                <option value="object">Object (Find f(x))</option>
                <option value="image">Image (Find x)</option>
            </select>

            <div id="absoluteExtraInputs"></div>

            <button id="absoluteAnalyzeBtn" type="button">
                Analyze Function
            </button>

            <button id="absoluteClearBtn" type="button">
                Clear
            </button>

            <div id="absoluteResult" aria-live="polite">
                Your result will appear here.
            </div>

            <div id="absoluteGraph"></div>

        </div>
    `;
}

if (absoluteValueCard) {
    const functionInput = document.getElementById("absoluteFunction");
    const analysisType = document.getElementById("absoluteAnalysisType");
    const extraInputs = document.getElementById("absoluteExtraInputs");
    const analyzeBtn = document.getElementById("absoluteAnalyzeBtn");
    const clearBtn = document.getElementById("absoluteClearBtn");
    const resultBox = document.getElementById("absoluteResult");
    const graphBox = document.getElementById("absoluteGraph");

    // Dynamic input fields
    analysisType.addEventListener("change", function () {
        const type = analysisType.value;

        if (type === "object") {
            extraInputs.innerHTML = `
                <label for="absoluteX">Enter x (Object)</label>
                <input type="number" id="absoluteX" step="any" placeholder="Example: 5">
            `;
        } else if (type === "image") {
            extraInputs.innerHTML = `
                <label for="absoluteY">Enter y (Image)</label>
                <input type="number" id="absoluteY" step="any" placeholder="Example: 8">
            `;
        } else if (type === "domain") {
            extraInputs.innerHTML = `
                <label for="absoluteLower">Lower Bound</label>
                <input type="number" id="absoluteLower" step="any" placeholder="Example: -5">

                <label for="absoluteUpper">Upper Bound</label>
                <input type="number" id="absoluteUpper" step="any" placeholder="Example: 5">
            `;
        } else {
            extraInputs.innerHTML = "";
        }
    });

    // Read function: a|bx+c|+d
    


function parseAbsoluteFunction(expression) {
    const cleaned = expression
        .replace(/\s+/g, "")
        .replace(/[−–]/g, "-")
        .replace(/[＋]/g, "+");

    function parseNumber(value) {
        const parts = value.split("/");

        if (parts.length === 1) {
            const number = Number(parts[0]);
            if (!Number.isFinite(number)) throw new Error();
            return number;
        }

        if (parts.length === 2) {
            const numerator = Number(parts[0]);
            const denominator = Number(parts[1]);

            if (
                !Number.isFinite(numerator) ||
                !Number.isFinite(denominator) ||
                denominator === 0
            ) {
                throw new Error();
            }

            return numerator / denominator;
        }

        throw new Error();
    }

    const numberPattern = String.raw`(?:\d+(?:\.\d*)?|\.\d+)(?:/(?:\d+(?:\.\d*)?|\.\d+))?`;

    const outer = cleaned.match(
        new RegExp(
            `^([+-]?${numberPattern})?\\|([^|]+)\\|([+-]${numberPattern})?$`
        )
    );

    if (!outer) {
        throw new Error("Invalid format. Example: 2|x-3|+4");
    }

    let a, d;

    try {
        a = outer[1] === undefined ? 1 : parseNumber(outer[1]);
        d = outer[3] === undefined ? 0 : parseNumber(outer[3]);
    } catch (error) {
        throw new Error("Invalid fraction in the function.");
    }

    const inside = outer[2];
    const terms = inside.match(/[+-]?[^+-]+/g);

    if (!terms || terms.join("") !== inside) {
        throw new Error("Invalid expression inside modulus.");
    }

    let b = 0;
    let c = 0;

    try {
        terms.forEach(term => {
            if (term.includes("x")) {
                const position = term.indexOf("x");

                if (term.indexOf("x", position + 1) !== -1) {
                    throw new Error();
                }

                let coefficient = term.slice(0, position);
                const denominator = term.slice(position + 1);

                if (coefficient === "" || coefficient === "+") {
                    coefficient = "1";
                } else if (coefficient === "-") {
                    coefficient = "-1";
                }

                let value = parseNumber(coefficient);

                if (denominator !== "") {
                    if (!denominator.startsWith("/")) throw new Error();
                    value /= parseNumber(denominator.slice(1));
                }

                b += value;
            } else {
                c += parseNumber(term);
            }
        });
    } catch (error) {
        throw new Error("Invalid linear expression or fraction inside modulus.");
    }

    if (![a, b, c, d].every(Number.isFinite) || b === 0) {
        throw new Error("Invalid coefficients. The coefficient of x cannot be zero.");
    }

    const h = -c / b;
    const k = d;

    return {
        a, b, c, d, h, k,
        f: x => a * Math.abs(b * x + c) + d
    };
}




    function formatNumber(value) {
        if (Math.abs(value) < 1e-10) return "0";
        return Number(value.toFixed(8)).toString();
    }

    // Analyze button
    analyzeBtn.addEventListener("click", function () {
        try {
            const fn = parseAbsoluteFunction(functionInput.value);
            const { a, h, k, f } = fn;
            const type = analysisType.value;

            let answer = "";

            if (type === "vertex") {
                answer = `Vertex: (${formatNumber(h)}, ${formatNumber(k)})`;
            }

            else if (type === "axis") {
                answer = `Axis of Symmetry: x = ${formatNumber(h)}`;
            }

            else if (type === "range") {
                if (a > 0) {
                    answer = `Range: y ≥ ${formatNumber(k)}`;
                } else if (a < 0) {
                    answer = `Range: y ≤ ${formatNumber(k)}`;
                } else {
                    answer = `Range: y = ${formatNumber(k)}`;
                }
            }

            else if (type === "minimum") {
                answer = a > 0
                    ? `Minimum value: ${formatNumber(k)} at x = ${formatNumber(h)}`
                    : a === 0
                        ? `Constant value: ${formatNumber(k)}`
                        : "No minimum value. The function decreases without bound.";
            }

            else if (type === "maximum") {
                answer = a < 0
                    ? `Maximum value: ${formatNumber(k)} at x = ${formatNumber(h)}`
                    : a === 0
                        ? `Constant value: ${formatNumber(k)}`
                        : "No maximum value. The function increases without bound.";
            }

            else if (type === "xintercept") {
                if (a === 0) {
                    answer = k === 0
                        ? "Every real x is an x-intercept."
                        : "No x-intercept.";
                } else {
                    const value = -k / a;

                    if (value < 0) {
                        answer = "No real x-intercept.";
                    } else {
                        const distance = value / Math.abs(fn.b);
                        const x1 = h - distance;
                        const x2 = h + distance;

                        answer = distance === 0
                            ? `X-Intercept: (${formatNumber(h)}, 0)`
                            : `X-Intercepts: (${formatNumber(x1)}, 0) and (${formatNumber(x2)}, 0)`;
                    }
                }
            }

            else if (type === "yintercept") {
                answer = `Y-Intercept: (0, ${formatNumber(f(0))})`;
            }

            else if (type === "object") {
                const x = Number(document.getElementById("absoluteX").value);

                if (document.getElementById("absoluteX").value.trim() === "") {
                    throw new Error("Please enter an x value.");
                }

                answer = `f(${formatNumber(x)}) = ${formatNumber(f(x))}`;
            }

            else if (type === "image") {
                const yInput = document.getElementById("absoluteY");
                const y = Number(yInput.value);

                if (yInput.value.trim() === "") {
                    throw new Error("Please enter a y value.");
                }

                if (a === 0) {
                    answer = y === k
                        ? "Every real x gives this image."
                        : "No solution.";
                } else {
                    const distanceValue = (y - k) / a;

                    if (distanceValue < 0) {
                        answer = "No real x value gives this image.";
                    } else {
                        const distance = distanceValue / Math.abs(fn.b);
                        const x1 = h - distance;
                        const x2 = h + distance;

                        answer = distance === 0
                            ? `Image: x = ${formatNumber(h)}`
                            : `Image: x = ${formatNumber(x1)} or x = ${formatNumber(x2)}`;
                    }
                }
            }

            else if (type === "domain") {
                const lowerInput = document.getElementById("absoluteLower");
                const upperInput = document.getElementById("absoluteUpper");

                const lower = Number(lowerInput.value);
                const upper = Number(upperInput.value);

                if (
                    lowerInput.value.trim() === "" ||
                    upperInput.value.trim() === "" ||
                    lower >= upper
                ) {
                    throw new Error("Enter valid lower and upper bounds. Lower must be smaller than upper.");
                }

                const y1 = f(lower);
                const y2 = f(upper);

                const minimum = a >= 0
                    ? (h >= lower && h <= upper ? k : Math.min(y1, y2))
                    : Math.min(y1, y2);

                const maximum = a <= 0
                    ? (h >= lower && h <= upper ? k : Math.max(y1, y2))
                    : Math.max(y1, y2);

                answer = `Domain: ${formatNumber(lower)} ≤ x ≤ ${formatNumber(upper)}\nRange: ${formatNumber(minimum)} ≤ y ≤ ${formatNumber(maximum)}`;
            }

            resultBox.textContent = answer;
            drawAbsoluteGraph(fn);

        } catch (error) {
            resultBox.textContent = error.message;
            graphBox.innerHTML = "";
        }
    });

    // Draw dynamic graph
    function drawAbsoluteGraph(fn) {
        const { f, h, k } = fn;

        const left = h - 8;
        const right = h + 8;
        const values = [];

        for (let i = 0; i <= 100; i++) {
            const x = left + (right - left) * i / 100;
            values.push({ x, y: f(x) });
        }

        const minY = Math.min(...values.map(p => p.y), k) - 2;
        const maxY = Math.max(...values.map(p => p.y), k) + 2;

        const width = 320;
        const height = 220;
        const pad = 25;

        const sx = x => pad + (x - left) / (right - left) * (width - 2 * pad);
        const sy = y => height - pad - (y - minY) / (maxY - minY) * (height - 2 * pad);

        const path = values.map((p, i) =>
            `${i === 0 ? "M" : "L"} ${sx(p.x)} ${sy(p.y)}`
        ).join(" ");

        graphBox.innerHTML = `
            <svg viewBox="0 0 ${width} ${height}" role="img"
                 aria-label="Absolute value function graph"
                 style="width:100%;max-width:420px;display:block;margin:20px auto;">
                <line x1="${pad}" y1="${sy(0)}" x2="${width-pad}" y2="${sy(0)}"
                      stroke="#9aa7b8" stroke-width="1"/>
                <line x1="${sx(0)}" y1="${pad}" x2="${sx(0)}" y2="${height-pad}"
                      stroke="#9aa7b8" stroke-width="1"/>
                <line x1="${sx(h)}" y1="${pad}" x2="${sx(h)}" y2="${height-pad}"
                      stroke="#94a3b8" stroke-dasharray="4 4"/>
                <path d="${path}" fill="none" stroke="#2878f0"
                      stroke-width="3" stroke-linecap="round"/>
                <circle cx="${sx(h)}" cy="${sy(k)}" r="4" fill="#e05252"/>
                <text x="${sx(h)+7}" y="${sy(k)-8}" font-size="10" fill="#17243b">
                    (${formatNumber(h)}, ${formatNumber(k)})
                </text>
            </svg>
        `;
    }

    clearBtn.addEventListener("click", function () {
        functionInput.value = "";
        extraInputs.innerHTML = "";
        analysisType.value = "vertex";
        resultBox.textContent = "Your result will appear here.";
        graphBox.innerHTML = "";
    });
}
