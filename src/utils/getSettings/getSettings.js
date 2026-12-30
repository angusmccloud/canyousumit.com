// import React, { useState, useEffect } from "react";

const getSettings = () => {
  const isDark = window.matchMedia('(prefers-color-scheme: dark)');
  const currentSettings = JSON.parse(localStorage.getItem('settings'));
  let settings = {
    darkMode: isDark.matches,
    lockTopCorner: true,
    showSums: true,
    moveMode: 'drag', // 'drag' or 'click'
  }
  // let isDarkMode = isDark.matches;
  if (currentSettings) {
    // isDarkMode = currentSettings.darkMode;
    // Settings saved before moveMode existed won't have it, so keep the default
    settings = { moveMode: settings.moveMode, ...currentSettings };
  }

  return settings;
}

export default getSettings;
