/* Review navigation metadata. Preserve registered routes and screen IDs. */
(() => {
  "use strict";
  const frames = [
    ["Main screens", "home", "01_Home", "Home"],
    ["Main screens", "profile", "02_Profile", "Profile"],
    ["My Bookings", "bookings/nirantar", "03_Bookings_Nirantar", "Option A · Nirantar"],
    ["My Bookings", "bookings/completed", "05_Bookings_Completed", "Option A · Completed"],
    ["Weekly sevas", "occurrence/U1", "50_Weekly_Scheduled", "Aarav · Next seva scheduled"],
    ["Weekly sevas", "occurrence/U3", "51_Weekly_Awaiting_Payment", "Rohit · Awaiting payment"],
    ["Weekly sevas", "occurrence/U4", "52_Weekly_Retrying", "Meera · Payment retrying"],
    ["Weekly sevas", "occurrence/N4-X", "53_Weekly_Cancelled", "Anjali · AutoPay cancelled"],
    ["Weekly sevas", "occurrence/U5", "54_Monthly_Kalashtami", "Vikram · Every Kalashtami"],
    ["4 week plans", "occurrence/N6-F0", "55_4Week_Paid", "Neha · Paid, 4 dates"],
    ["4 week plans", "occurrence/N7-F0", "56_4Week_Pending", "Pooja · Payment pending"],
    ["4 week plans", "occurrence/N8-F0", "57_4Week_Retrying", "Ritu · Payment retrying"],
    ["4 week plans", "occurrence/N12-F0", "58_4Week_AutoPay_Cancelled", "Kiran · AutoPay cancelled"],
    ["4 week plans", "occurrence/N14-F0", "59_One_Time_4Week", "Meenal · One-time 4 weeks"],
    ["8 week plans", "occurrence/N9-F0", "60_8Week_Paid", "Sunita · Paid, 8 dates"],
    ["8 week plans", "occurrence/N13-F0", "61_8Week_AutoPay_Cancelled", "Anita · AutoPay cancelled"],
    ["One time seva", "occurrence/U2", "19_Occurrence_One_Time", "One time scheduled"],
    ["Dates and history", "history/N2", "15_Occurrence_History", "Full date history"],
    ["Dates and history", "occurrence/C1", "20_Occurrence_Completed", "Performed · Evidence ready"],
    ["Resume flow", "resume/package/N4", "62_Resume_Choose_Seva", "Choose your seva"],
    ["Resume flow", "resume/payment/N4", "63_Resume_Payment", "Payment"],
    ["Resume flow", "payment/success", "39_Booking_Confirmed", "Confirmed after payment"],
  ];
  window.designFrames = frames.map(([group, route, file, title]) => ({
    group,
    route,
    file,
    title,
  }));

  Object.assign(window.JBDesign, {
    frames,
  });
})();