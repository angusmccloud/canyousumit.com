import React, { useState } from "react";
import FormGroup from '@mui/material/FormGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import Switch from '@mui/material/Switch';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import { colorPalette } from '../../consts';
import { Text, Container, Modal } from '../../components';
import { getSettings, setSettings } from '../../utils';

const SettingsModal = (props) => {
  const colors = colorPalette();
  const [settings, setSettingsState] = useState(getSettings());

  const updateSetting = (setting, value) => {
    const newSettings = { ...settings };
    newSettings[setting] = value;
    setSettingsState(newSettings);
    setSettings(newSettings);
    props.handleThemeChange();
  };

  const handleSettingChange = (event) => {
    updateSetting(event.target.name, event.target.checked);
  };

  const handleMoveModeChange = (event, value) => {
    // Value is null when they click the option that's already selected
    if (value !== null) {
      updateSetting('moveMode', value);
    }
  };

  const toggleButtonStyle = {
    width: 80,
    color: colors.textDefault,
    borderColor: colors.primaryBlue,
    '&.Mui-selected, &.Mui-selected:hover': {
      color: colors.white,
      backgroundColor: colors.primaryBlue,
    },
  };

  return (
    <Modal
      visible={props.visible}
      setShowModal={props.showModal}
      minWidth={500}
      maxWidth={700}
    >
      <>
        <Text size='XXL' weight='bold' color={colors.textDefault}>
          Settings
        </Text>
        <Container style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', paddingTop: 15, paddingBottom: 5 }}>
          <ToggleButtonGroup exclusive size='small' value={settings.moveMode} onChange={handleMoveModeChange} aria-label="How to Move Numbers">
            <ToggleButton value='drag' sx={toggleButtonStyle}>Drag</ToggleButton>
            <ToggleButton value='click' sx={toggleButtonStyle}>Click</ToggleButton>
          </ToggleButtonGroup>
          <Container style={{ paddingLeft: 10 }}>
            <Text color={colors.textDefault}>
              to Move Numbers
            </Text>
          </Container>
        </Container>
        <FormGroup>
          <FormControlLabel control={<Switch style={{ color: colors.textDefault }} checked={settings.darkMode} onChange={handleSettingChange} name='darkMode' />} label="Dark Mode" style={{ color: colors.textDefault }} />
          <FormControlLabel control={<Switch style={{ color: colors.textDefault }} checked={settings.showSums} onChange={handleSettingChange} name='showSums' />} label="Show Sums (Easier)" style={{ color: colors.textDefault }} />
          <FormControlLabel control={<Switch style={{ color: colors.textDefault }} checked={settings.lockTopCorner} onChange={handleSettingChange} name='lockTopCorner' />} label="Start with Top Corner (Easier)" style={{ color: colors.textDefault }} />
        </FormGroup>
      </>
    </Modal>
  );
}

export default SettingsModal;
