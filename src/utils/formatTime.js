function formatTime(dateString) {
  return new Date(dateString).toLocaleTimeString("en-US", {
    hour: "numeric",
    hour12: true,
  });
}

export default formatTime;
