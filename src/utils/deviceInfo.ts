export const getDeviceName = () => {
    const ua = navigator.userAgent;
  
    let device = "Unknown Device";
    let browser = "Unknown Browser";
  
    // Device
    if (/iPhone/i.test(ua)) device = "iPhone";
    else if (/iPad/i.test(ua)) device = "iPad";
    else if (/Android/i.test(ua)) device = "Android Device";
    else if (/Windows/i.test(ua)) device = "Windows PC";
    else if (/Mac/i.test(ua)) device = "MacBook";
  
    // Browser
    if (/Chrome/i.test(ua)) browser = "Chrome";
    else if (/Firefox/i.test(ua)) browser = "Firefox";
    else if (/Safari/i.test(ua)) browser = "Safari";
    else if (/Edg/i.test(ua)) browser = "Edge";
  
    return `${device} - ${browser}`;
  };

  export const getPlatform = () => {
    const ua = navigator.userAgent;
  
    if (/iPhone|iPad|iPod/i.test(ua)) return "ios";
    if (/Android/i.test(ua)) return "android";
    if (/Windows/i.test(ua)) return "windows";
    if (/Mac/i.test(ua)) return "mac";
    if (/Linux/i.test(ua)) return "linux";
  
    return "unknown";
  };
