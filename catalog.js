// =========================================================================
// COMMERCIAL AV CORE HARDWARE DATABASE
// Strictly core hardware — no standalone cables, mounts, or blank plates.
// =========================================================================
// Primary ports exclude separate uplinks and auxiliary copper ports.
// For all-10G fabrics the ports are shared between endpoints and uplinks.
function netgear(id, model, sku, ports, speed, uplinks, uplinkSpeed, poe, extra = 0, fiber = 0) {
  const copper = ports - fiber;
  const media = fiber === ports ? 'Fiber' : fiber ? 'Mixed' : 'Copper';
  const layout = [
    copper && `${copper} × ${speed}G RJ45`,
    fiber && `${fiber} × 10G SFP+`,
    extra && `${extra} × 1G RJ45`
  ].filter(Boolean).join(' + ');
  const link = uplinks ? `${uplinks} × ${uplinkSpeed}G ${({1:'SFP',10:'SFP+',25:'SFP28'})[uplinkSpeed]}`
    : 'Shared 10G ports';
  const poeLabel = poe === 'None' ? 'No PoE output' : poe === 'Unlisted' ? 'PoE output unverified' : `${copper} × ${poe}`;
  return {
    id, manufacturer:'NETGEAR', category:'Network Switches', model, sku, media,
    accessPorts:ports, portGbps:speed, uplinkGbps:uplinkSpeed, poe,
    hdmiIn:0, hdmiOut:0, resolutionTier:'NETWORK', resolutionLabel:layout,
    transports:[...(speed < 10 ? ['AVoIP_1G'] : []), ...(uplinkSpeed >= 10 ? ['AVoIP_10G'] : [])],
    usbKvm:[], audioProtocols:[], physicalAudio:[], audioSummary:poeLabel,
    control:['Web UI','SNMP'], formFactor:'1RU', rackUnits:1, formLabel:'1RU rack space',
    power:['INTERNAL_AC'], powerLabel:'AC supply · ' + poeLabel,
    specialties:{uplinks:link, poeStandard:poe},
    summary:`${sku ? sku + ' · ' : ''}Managed ${media.toLowerCase()} switch · ${layout} · ${link}`
  };
}

const AV_EQUIPMENT_DB = [

  // ==================== LIGHTWARE ====================
  {
    id: 'lwe-04', manufacturer: 'Lightware', model: 'UCX-4x3-HCM40', category: 'Matrix Switchers',
    hdmiIn: 4, hdmiOut: 3, resolutionTier: '4K60_444', resolutionLabel: '4K/60 4:4:4 Universal 4x3 Matrix Switcher',
    transports: ['HDMI', 'USB-C'], usbKvm: ['USB_C_PD'], audioProtocols: [], physicalAudio: ['ANALOG_2PLUS'],
    audioSummary: 'Analog audio I/O with HDMI embedded audio', control: ['TCP/IP', 'RS232', 'USB'], formFactor: '1RU', rackUnits: 1, formLabel: '1RU Rackmount',
    power: ['INTERNAL_AC'], powerLabel: 'Internal AC', specialties: { seamless: false, hdcp23: true, dualScreen: true, usbCPower: 'Up to 100W' },
    summary: 'Lightware UCX-4x3-HCM40 universal matrix switcher for dual-screen rooms, combining HDMI and USB-C connectivity with 4K60 signal management, audio, control and USB-C charging.'
  },
  {
    id: 'lwe-01', manufacturer: 'Lightware', model: 'MMX6x2-HT400', category: 'Matrix Switchers',
    hdmiIn: 6, hdmiOut: 2, resolutionTier: '4K60_444', resolutionLabel: '4K/60 4:4:4 (18Gbps) HDMI matrix switcher',
    transports: ['HDMI', 'USB-C'], usbKvm: [], audioProtocols: [], physicalAudio: ['ANALOG_2PLUS'],
    audioSummary: 'Analog audio de-embedding', control: ['RS232', 'TCP/IP', 'IR'], formFactor: '1RU', rackUnits: 1, formLabel: '1RU Rackmount',
    power: ['INTERNAL_AC'], powerLabel: 'Internal AC', specialties: { seamless: false, hdcp23: true },
    summary: 'Compact 6x2 HDMI matrix switcher supporting 18Gbps 4K60 video, USB-C connectivity, audio de-embedding and professional control.'
  },
  {
    id: 'lwe-02', manufacturer: 'Lightware', model: 'UBEX-HPX-TX100', category: 'AVoIP',
    hdmiIn: 1, hdmiOut: 0, resolutionTier: '4K60_444', resolutionLabel: '4K/60 4:4:4 AV-over-IP Encoder',
    transports: ['HDMI', 'AVoIP_10G'], usbKvm: ['USB_HOST_SWITCH'], audioProtocols: [], physicalAudio: [],
    audioSummary: 'Embedded HDMI audio', control: ['TCP/IP', 'RS232'], formFactor: 'HALF_RACK', rackUnits: 1, formLabel: 'Half-Rack / Surface Mount',
    power: ['INTERNAL_AC'], powerLabel: 'External DC power supply', specialties: { avoipRole: 'Encoder', avoipBandwidth: '10GbE', hdcp23: true },
    summary: 'UBEX 10GbE AV-over-IP transmitter for distributing 4K60 HDMI video with USB and control over a managed network.'
  },
  {
    id: 'lwe-03', manufacturer: 'Lightware', model: 'UBEX-HPX-RX100', category: 'AVoIP',
    hdmiIn: 0, hdmiOut: 1, resolutionTier: '4K60_444', resolutionLabel: '4K/60 4:4:4 AV-over-IP Decoder',
    transports: ['HDMI', 'AVoIP_10G'], usbKvm: ['USB_HOST_SWITCH'], audioProtocols: [], physicalAudio: [],
    audioSummary: 'De-embedded HDMI audio', control: ['TCP/IP', 'RS232'], formFactor: 'HALF_RACK', rackUnits: 1, formLabel: 'Half-Rack / Surface Mount',
    power: ['INTERNAL_AC'], powerLabel: 'External DC power supply', specialties: { avoipRole: 'Decoder', avoipBandwidth: '10GbE', hdcp23: true },
    summary: 'UBEX 10GbE AV-over-IP receiver for decoding 4K60 HDMI video with USB and control at the display endpoint.'
  },
  // ==================== NETGEAR ====================
  // ID, model, SKU, primary count/rate, uplink count/rate, PoE, extra RJ45, primary SFP+
  netgear('net-04','M4250-9G1F-PoE+', 'GSM4210P', 8,1,1,1,'PoE+',1),
  netgear('net-05','M4250-10G2F-PoE+', 'GSM4212P', 8,1,2,1,'PoE+',2),
  netgear('net-01','M4250-10G2XF-PoE+', 'GSM4212PX', 8,1,2,10,'PoE+',2),
  netgear('net-06','M4250-10G2XF-PoE++', 'GSM4212UX', 8,1,2,10,'PoE++',2),
  netgear('net-07','M4250-26G4F-PoE+', 'GSM4230P', 24,1,4,1,'PoE+',2),
  netgear('net-02','M4250-26G4XF-PoE+', 'GSM4230PX', 24,1,4,10,'PoE+',2),
  netgear('net-08','M4250-26G4XF-PoE++', 'GSM4230UP', 24,1,4,10,'PoE++',2),
  netgear('net-09','M4250-40G8F-PoE+', 'GSM4248P', 40,1,8,1,'PoE+'),
  netgear('net-10','M4250-40G8XF-PoE+', 'GSM4248PX', 40,1,8,10,'PoE+'),
  netgear('net-11','M4250-40G8XF-PoE++', 'GSM4248UX', 40,1,8,10,'PoE++'),
  netgear('net-12','M4250-12M2XF', 'MSM4214X', 12,2.5,2,10,'None'),
  netgear('net-13','M4250-16XF', 'XSM4216F', 16,10,0,10,'None',0,16),

  netgear('net-14','M4300-8X8F', 'XSM4316S', 16,10,0,10,'None',0,8),
  netgear('net-15','M4300-12X12F', 'XSM4324S', 24,10,0,10,'None',0,12),
  netgear('net-16','M4300-24X24F', 'XSM4348S', 48,10,0,10,'None',0,24),
  netgear('net-17','M4300-24X', 'XSM4324CS', 24,10,0,10,'None'),
  netgear('net-18','M4300-48X', 'XSM4348CS', 48,10,0,10,'None'),

  netgear('net-19','M4350-24G4XF', 'GSM4328', 24,1,4,10,'None'),
  netgear('net-20','M4350-24G4XF-PoE+', 'GSM4328P', 24,1,4,10,'PoE+'),
  netgear('net-21','M4350-48G4XF', 'GSM4352', 48,1,4,10,'None'),
  netgear('net-22','M4350-48G4XF-PoE+', 'GSM4352P', 48,1,4,10,'PoE+'),
  netgear('net-03','M4350-24X4V', 'XSM4328CV', 24,10,4,25,'PoE++'),
  netgear('net-23','M4350-24F4V', 'XSM4328FV', 24,10,4,25,'None',0,24),

  // ==================== MIDSPAN INJECTORS ====================
  {
    id: 'poe-01', manufacturer: 'Extron', model: 'XTP PI 100', category: 'Midspan Injectors',
    hdmiIn: 0, hdmiOut: 0, resolutionTier: 'NETWORK', resolutionLabel: 'Single-port 802.3af PoE Midspan Injector',
    transports: ['AVoIP_1G'], usbKvm: [], audioProtocols: [], physicalAudio: [],
    audioSummary: 'PoE power and data injection', control: [], formFactor: 'SURFACE', rackUnits: 0, formLabel: 'Desktop / Wall Mount',
    power: ['INTERNAL_AC'], powerLabel: '100-240V AC',
    specialties: { poeStandard: 'IEEE 802.3af', poeBudget: '15.4 W', dataRate: '10/100/1000 Mbps' },
    summary: 'Compact single-port PoE midspan injector for powering compatible Extron endpoints over twisted-pair Ethernet.'
  },
  {
    id: 'poe-02', manufacturer: 'Crestron', model: 'PWE-4803RU', category: 'Midspan Injectors',
    hdmiIn: 0, hdmiOut: 0, resolutionTier: 'NETWORK', resolutionLabel: 'Single-port 802.3af PoE Midspan Injector',
    transports: ['AVoIP_1G'], usbKvm: [], audioProtocols: [], physicalAudio: [],
    audioSummary: 'PoE power and data injection', control: [], formFactor: 'SURFACE', rackUnits: 0, formLabel: 'Compact Desktop',
    power: ['INTERNAL_AC'], powerLabel: '100-240V AC',
    specialties: { poeStandard: 'IEEE 802.3af', poeBudget: '15.4 W', dataRate: '10/100/1000 Mbps' },
    summary: 'Single-port PoE injector that adds 48V DC power to Ethernet data for compatible Crestron network devices.'
  },
  {
    id: 'poe-03', manufacturer: 'Extron', model: 'XTP PI 1000', category: 'Midspan Injectors',
    hdmiIn: 0, hdmiOut: 0, resolutionTier: 'NETWORK', resolutionLabel: 'Single-port 802.3at PoE+ Midspan Injector',
    transports: ['AVoIP_1G', 'AVoIP_10G'], usbKvm: [], audioProtocols: [], physicalAudio: [],
    audioSummary: 'PoE+ power and data injection', control: [], formFactor: 'SURFACE', rackUnits: 0, formLabel: 'Desktop / Wall Mount',
    power: ['INTERNAL_AC'], powerLabel: '100-240V AC',
    specialties: { poeStandard: 'IEEE 802.3at', poeBudget: '30 W', dataRate: '10/100/1000 Mbps' },
    summary: 'Single-port PoE+ midspan injector for powering higher-wattage AV-over-IP endpoints over standard Ethernet cabling.'
  },
  {
    id: 'ext-01', manufacturer: 'Extron', model: 'DXP 1616 HD 4K PLUS', category: 'Matrix Switchers',
    hdmiIn: 16, hdmiOut: 16, resolutionTier: '4K60_444', resolutionLabel: '4K/60 4:4:4 (18Gbps)',
    transports: ['HDMI'], usbKvm: [], audioProtocols: [],
    physicalAudio: ['ANALOG_8PLUS'], audioSummary: 'De-embedded 16x Stereo Analog Audio Outputs',
    control: ['RS232', 'CEC'], formFactor: '3RU_PLUS', rackUnits: 3, formLabel: '3RU Full Rack',
    power: ['INTERNAL_AC', 'REDUNDANT_PSU'], powerLabel: 'Internal 100-240V AC (Optional Redundant)',
    specialties: { seamless: false, multiview: false, hdcp23: true },
    summary: 'High-performance 16x16 18Gbps HDMI matrix switcher with EDID Minder, Key Minder, and analog audio de-embedding.'
  },
  {
    id: 'ext-02', manufacturer: 'Extron', model: 'DXP 88 HD 4K PLUS', category: 'Matrix Switchers',
    hdmiIn: 8, hdmiOut: 8, resolutionTier: '4K60_444', resolutionLabel: '4K/60 4:4:4 (18Gbps)',
    transports: ['HDMI'], usbKvm: [], audioProtocols: [],
    physicalAudio: ['ANALOG_8PLUS'], audioSummary: 'De-embedded 8x Stereo Analog Captive Screw',
    control: ['RS232', 'CEC'], formFactor: '1RU', rackUnits: 1, formLabel: '1RU Full Rack',
    power: ['INTERNAL_AC'], powerLabel: 'Internal 100-240V AC',
    specialties: { seamless: false, multiview: false, hdcp23: true },
    summary: 'Compact 1RU 8x8 18Gbps HDMI matrix switcher with independent analog audio de-embedding and automatic cable equalization.'
  },
  {
    id: 'ext-03', manufacturer: 'Extron', model: 'IN1808', category: 'Matrix Switchers',
    hdmiIn: 6, hdmiOut: 2, resolutionTier: '4K60_444', resolutionLabel: '4K/60 4:4:4 Vector 4K Scaling',
    transports: ['HDMI', 'DisplayPort', 'USB-C', 'HDBaseT'], usbKvm: ['USB_HOST_SWITCH'],
    audioProtocols: [], physicalAudio: ['PHANTOM', 'ANALOG_4PLUS'],
    audioSummary: '4x Mic/Line In (48V Phantom), 8-Ch Audio Mixer, Stereo Line Out',
    control: ['RS232', 'RELAY', 'IR', 'CEC'], formFactor: '1RU', rackUnits: 1, formLabel: '1RU Full Rack',
    power: ['INTERNAL_AC'], powerLabel: 'Internal 100-240V AC',
    specialties: { seamless: true, multiview: false, hdcp23: true },
    summary: '8-input seamless scaling presentation switcher featuring HDMI, DisplayPort, USB-C, and DTP/HDBaseT I/O with built-in audio mixing.'
  },
  {
    id: 'ext-04', manufacturer: 'Extron', model: 'DTP CrossPoint 84 4K IPCP SA', category: 'Matrix Switchers',
    hdmiIn: 6, hdmiOut: 2, resolutionTier: '4K60_420', resolutionLabel: '4K/60 4:2:0 Vector 4K Scaling',
    transports: ['HDMI', 'HDBaseT'], usbKvm: [], audioProtocols: [],
    physicalAudio: ['AEC', 'PHANTOM', 'ANALOG_8PLUS', 'HIGH_Z_70V', 'LOW_Z'],
    audioSummary: 'Built-in 12x8 ProDSP w/ AEC, 4x Mic/Line, 100W 70V/100V or 2x50W Low-Z Amp',
    control: ['RS232', 'RELAY', 'IR', 'GPIO'], formFactor: '2RU', rackUnits: 2, formLabel: '2RU Full Rack',
    power: ['INTERNAL_AC'], powerLabel: 'Internal 100-240V AC',
    specialties: { seamless: true, multiview: false, hdcp23: false },
    summary: 'All-in-one 8x4 scaling matrix switcher with integrated DTP extension, 12x8 ProDSP, 100W amplifier, and IPCP Pro control processor.'
  },
  {
    id: 'ext-05', manufacturer: 'Extron', model: 'NAV E 121', category: 'AVoIP',
    hdmiIn: 1, hdmiOut: 1, resolutionTier: '4K60_444', resolutionLabel: '4K/60 4:4:4 PURE3 1GbE',
    transports: ['HDMI', 'AVoIP_1G'], usbKvm: [], audioProtocols: ['AES67'],
    physicalAudio: [], audioSummary: 'HDMI Embedded + AES67 Network Audio Stream',
    control: ['RS232', 'CEC'], formFactor: 'SURFACE', rackUnits: 0, formLabel: 'Low-Profile Surface / 1U Shelf',
    power: ['POE'], powerLabel: 'PoE (802.3af) or 12V DC',
    specialties: { avoipRole: 'Encoder', avoipBandwidth: '1GbE' },
    summary: 'Ultra-low-latency 1Gbps Pro AV over IP encoder with HDMI loop-through and native AES67 audio streaming.'
  },
  {
    id: 'ext-06', manufacturer: 'Extron', model: 'NAV SD 521', category: 'AVoIP',
    hdmiIn: 1, hdmiOut: 1, resolutionTier: '4K60_444', resolutionLabel: '4K/60 4:4:4 Vector 4K Scaling',
    transports: ['HDMI', 'USB-C', 'AVoIP_1G'], usbKvm: ['USB_HOST_SWITCH', 'USB_C_PD'],
    audioProtocols: ['AES67'], physicalAudio: ['ANALOG_4PLUS'],
    audioSummary: 'Balanced Stereo Line In/Out + AES67',
    control: ['RS232', 'IR', 'CEC'], formFactor: 'HALF_RACK', rackUnits: 1, formLabel: '1RU Half-Rack',
    power: ['POE_PLUS_PLUS'], powerLabel: 'PoE++ (802.3bt) for 60W USB-C PD',
    specialties: { avoipRole: 'Decoder', avoipBandwidth: '1GbE' },
    summary: '1GbE NAV scaling decoder with local HDMI & USB-C (60W PD) inputs and USB 2.0 KVM host/device routing.'
  },
  {
    id: 'ext-07', manufacturer: 'Extron', model: 'NAV E 501', category: 'AVoIP',
    hdmiIn: 1, hdmiOut: 1, resolutionTier: '4K60_444', resolutionLabel: '4K/60 4:4:4 Uncompressed 10GbE',
    transports: ['HDMI', 'AVoIP_10G'], usbKvm: ['USB_HOST_SWITCH'],
    audioProtocols: ['AES67'], physicalAudio: [],
    audioSummary: 'HDMI Embedded + AES67 Audio',
    control: ['RS232', 'IR', 'CEC'], formFactor: 'HALF_RACK', rackUnits: 1, formLabel: '1RU Half-Rack',
    power: ['POE', 'INTERNAL_AC'], powerLabel: 'PoE+ or External 12V PSU',
    specialties: { avoipRole: 'Encoder', avoipBandwidth: '10GbE' },
    summary: 'Zero-frame-latency 10Gbps fiber/copper AVoIP encoder with USB 2.0 KVM extension and HDMI loop-out.'
  },
  {
    id: 'ext-08', manufacturer: 'Extron', model: 'DMP 128 Plus C V AT', category: 'DSPs',
    hdmiIn: 0, hdmiOut: 0, resolutionTier: '1080P60', resolutionLabel: '12x8 ProDSP Conferencing Processor',
    transports: [], usbKvm: ['USB_AUDIO'], audioProtocols: ['Dante', 'AES67', 'USB_Audio'],
    physicalAudio: ['AEC', 'PHANTOM', 'ANALOG_8PLUS'],
    audioSummary: '12x Mic/Line In (48V + 12x AEC), 8x Line Out, 48x24 Dante/AES67, 8x VoIP, USB Audio',
    control: ['RS232', 'GPIO'], formFactor: '1RU', rackUnits: 1, formLabel: '1RU Full Rack',
    power: ['INTERNAL_AC'], powerLabel: 'Internal 100-240V AC',
    specialties: { aecChannels: 12, danteChannels: 48 },
    summary: '12x8 ProDSP digital matrix processor featuring 12 channels of AEC, 48x24 Dante, 8-line SIP VoIP, and USB audio.'
  },
  {
    id: 'ext-09', manufacturer: 'Extron', model: 'DMP 64 Plus C V AT', category: 'DSPs',
    hdmiIn: 0, hdmiOut: 0, resolutionTier: '1080P60', resolutionLabel: '6x4 ProDSP Conferencing Processor w/ Dante & VoIP',
    transports: [], usbKvm: ['USB_AUDIO'], audioProtocols: ['Dante', 'AES67', 'USB_Audio'],
    physicalAudio: ['AEC', 'PHANTOM', 'ANALOG_4PLUS'],
    audioSummary: '6x Mic/Line In (48V + 6x AEC), 4x Line Out, 32x16 Dante/AES67, 8x VoIP, USB Audio',
    control: ['RS232', 'GPIO'], formFactor: 'HALF_RACK', rackUnits: 1, formLabel: '1RU Half-Rack',
    power: ['POE', 'INTERNAL_AC'], powerLabel: 'PoE+ (802.3at) or External 12V DC PSU',
    specialties: { aecChannels: 6, danteChannels: 32 },
    summary: 'Compact half-rack 6x4 ProDSP conferencing audio processor with 6 AEC channels, 32x16 Dante/AES67, 8-line VoIP, ACP bus, and USB audio.'
  },
  {
    id: 'ext-133', manufacturer: 'Extron', model: 'DMP 64 Plus C AT', category: 'DSPs',
    hdmiIn: 0, hdmiOut: 0, resolutionTier: '1080P60', resolutionLabel: '6x4 ProDSP Conferencing Processor w/ Dante',
    transports: [], usbKvm: ['USB_AUDIO'], audioProtocols: ['Dante', 'AES67', 'USB_Audio'],
    physicalAudio: ['AEC', 'PHANTOM', 'ANALOG_4PLUS'],
    audioSummary: '6x Mic/Line In (48V + 6x AEC), 4x Line Out, 32x16 Dante/AES67, USB Audio',
    control: ['RS232', 'GPIO'], formFactor: 'HALF_RACK', rackUnits: 1, formLabel: '1RU Half-Rack',
    power: ['POE', 'INTERNAL_AC'], powerLabel: 'PoE+ (802.3at) or External 12V DC PSU',
    specialties: { aecChannels: 6, danteChannels: 32 },
    summary: 'PoE+ powered half-rack 6x4 ProDSP conferencing processor with 6 AEC channels, 32x16 Dante/AES67 networking, ACP bus, and USB audio.'
  },
  {
    id: 'ext-134', manufacturer: 'Extron', model: 'DMP 64 Plus C V', category: 'DSPs',
    hdmiIn: 0, hdmiOut: 0, resolutionTier: '1080P60', resolutionLabel: '6x4 ProDSP Conferencing Processor w/ VoIP & USB',
    transports: [], usbKvm: ['USB_AUDIO'], audioProtocols: ['USB_Audio'],
    physicalAudio: ['AEC', 'PHANTOM', 'ANALOG_4PLUS'],
    audioSummary: '6x Mic/Line In (48V + 6x AEC), 4x Line Out, 8x SIP VoIP Lines, USB Audio',
    control: ['RS232', 'GPIO'], formFactor: 'HALF_RACK', rackUnits: 1, formLabel: '1RU Half-Rack',
    power: ['INTERNAL_AC'], powerLabel: 'External 12V DC PSU',
    specialties: { aecChannels: 6, danteChannels: 0 },
    summary: 'Half-rack 6x4 ProDSP conferencing processor equipped with 6 AEC channels, 8-line SIP 2.0 VoIP, EXP expansion port, and USB audio.'
  },
  {
    id: 'ext-135', manufacturer: 'Extron', model: 'DMP 64 Plus C', category: 'DSPs',
    hdmiIn: 0, hdmiOut: 0, resolutionTier: '1080P60', resolutionLabel: '6x4 ProDSP Conferencing Processor w/ AEC & USB',
    transports: [], usbKvm: ['USB_AUDIO'], audioProtocols: ['USB_Audio'],
    physicalAudio: ['AEC', 'PHANTOM', 'ANALOG_4PLUS'],
    audioSummary: '6x Mic/Line In (48V + 6x AEC), 4x Line Out, EXP Port, USB Audio',
    control: ['RS232', 'GPIO'], formFactor: 'HALF_RACK', rackUnits: 1, formLabel: '1RU Half-Rack',
    power: ['INTERNAL_AC'], powerLabel: 'External 12V DC PSU',
    specialties: { aecChannels: 6, danteChannels: 0 },
    summary: 'Compact half-rack 6x4 ProDSP conferencing processor with 6 channels of AEC, configurable 4x4 USB audio, ACP bus, and EXP expansion.'
  },
  {
    id: 'ext-136', manufacturer: 'Extron', model: 'XMP 240', category: 'DSPs',
    hdmiIn: 0, hdmiOut: 0, resolutionTier: '1080P60', resolutionLabel: '24-Ch AEC & 48x48 Dante Audio DSP Matrix Processor',
    transports: [], usbKvm: [], audioProtocols: ['Dante', 'AES67'],
    physicalAudio: ['AEC'],
    audioSummary: '24x Independent AEC Channels, 48x48 Dante / AES67, 16x16 EXP Expansion Bus',
    control: ['RS232'], formFactor: 'HALF_RACK', rackUnits: 1, formLabel: '1RU Half-Rack',
    power: ['POE', 'INTERNAL_AC'], powerLabel: 'PoE+ (802.3at) or External 12V DC PSU',
    specialties: { aecChannels: 24, danteChannels: 48 },
    summary: 'Half-rack Dante/AES67 audio DSP matrix processor featuring 24 AEC channels, 48x48 Dante routing, FlexInputs, and 16x16 EXP expansion to DMP Plus.'
  },
  {
    id: 'ext-137', manufacturer: 'Extron', model: 'DMP 128 Plus C AT', category: 'DSPs',
    hdmiIn: 0, hdmiOut: 0, resolutionTier: '1080P60', resolutionLabel: '12x8 ProDSP Conferencing Processor w/ AEC & Dante',
    transports: [], usbKvm: ['USB_AUDIO'], audioProtocols: ['Dante', 'AES67', 'USB_Audio'],
    physicalAudio: ['AEC', 'PHANTOM', 'ANALOG_8PLUS'],
    audioSummary: '12x Mic/Line In (48V + 12x AEC), 8x Line Out, 48x24 Dante/AES67, USB Audio',
    control: ['RS232', 'GPIO'], formFactor: '1RU', rackUnits: 1, formLabel: '1RU Full Rack',
    power: ['INTERNAL_AC'], powerLabel: 'Internal 100-240V AC',
    specialties: { aecChannels: 12, danteChannels: 48 },
    summary: '1RU 12x8 ProDSP digital matrix processor certified for Teams & Zoom Rooms with 12 AEC channels, 48x24 Dante/AES67, and USB audio.'
  },
  {
    id: 'ext-138', manufacturer: 'Extron', model: 'DMP 128 Plus C V', category: 'DSPs',
    hdmiIn: 0, hdmiOut: 0, resolutionTier: '1080P60', resolutionLabel: '12x8 ProDSP Conferencing Processor w/ AEC & VoIP',
    transports: [], usbKvm: ['USB_AUDIO'], audioProtocols: ['USB_Audio'],
    physicalAudio: ['AEC', 'PHANTOM', 'ANALOG_8PLUS'],
    audioSummary: '12x Mic/Line In (48V + 12x AEC), 8x Line Out, 8x SIP VoIP Lines, USB Audio',
    control: ['RS232', 'GPIO'], formFactor: '1RU', rackUnits: 1, formLabel: '1RU Full Rack',
    power: ['INTERNAL_AC'], powerLabel: 'Internal 100-240V AC',
    specialties: { aecChannels: 12, danteChannels: 0 },
    summary: '1RU 12x8 ProDSP conferencing processor with 12 AEC channels, 8-line SIP 2.0 VoIP interface, ACP bus, and configurable USB audio.'
  },
  {
    id: 'ext-139', manufacturer: 'Extron', model: 'DMP 128 Plus C', category: 'DSPs',
    hdmiIn: 0, hdmiOut: 0, resolutionTier: '1080P60', resolutionLabel: '12x8 ProDSP Conferencing Processor w/ AEC & USB',
    transports: [], usbKvm: ['USB_AUDIO'], audioProtocols: ['USB_Audio'],
    physicalAudio: ['AEC', 'PHANTOM', 'ANALOG_8PLUS'],
    audioSummary: '12x Mic/Line In (48V + 12x AEC), 8x Line Out, EXP Port, USB Audio',
    control: ['RS232', 'GPIO'], formFactor: '1RU', rackUnits: 1, formLabel: '1RU Full Rack',
    power: ['INTERNAL_AC'], powerLabel: 'Internal 100-240V AC',
    specialties: { aecChannels: 12, danteChannels: 0 },
    summary: '1RU 12x8 ProDSP digital matrix processor with 12 channels of AEC, USB audio interface, 8 audio file players, and EXP expansion port.'
  },
  {
    id: 'ext-140', manufacturer: 'Extron', model: 'DMP 128 Plus AT', category: 'DSPs',
    hdmiIn: 0, hdmiOut: 0, resolutionTier: '1080P60', resolutionLabel: '12x8 ProDSP Digital Matrix Processor w/ Dante',
    transports: [], usbKvm: ['USB_AUDIO'], audioProtocols: ['Dante', 'AES67', 'USB_Audio'],
    physicalAudio: ['PHANTOM', 'ANALOG_8PLUS'],
    audioSummary: '12x Mic/Line In (48V Phantom), 8x Line Out, 48x24 Dante/AES67, USB Audio',
    control: ['RS232', 'GPIO'], formFactor: '1RU', rackUnits: 1, formLabel: '1RU Full Rack',
    power: ['INTERNAL_AC'], powerLabel: 'Internal 100-240V AC',
    specialties: { aecChannels: 0, danteChannels: 48 },
    summary: '1RU 12x8 ProDSP matrix processor for sound reinforcement and multi-zone routing with 48x24 Dante/AES67, 20 analog I/O, and USB audio.'
  },
  {
    id: 'ext-141', manufacturer: 'Extron', model: 'DMP 128 Plus', category: 'DSPs',
    hdmiIn: 0, hdmiOut: 0, resolutionTier: '1080P60', resolutionLabel: '12x8 ProDSP Digital Matrix Processor',
    transports: [], usbKvm: ['USB_AUDIO'], audioProtocols: ['USB_Audio'],
    physicalAudio: ['PHANTOM', 'ANALOG_8PLUS'],
    audioSummary: '12x Mic/Line In (48V Phantom), 8x Line Out, EXP Bus, USB Audio',
    control: ['RS232', 'GPIO'], formFactor: '1RU', rackUnits: 1, formLabel: '1RU Full Rack',
    power: ['INTERNAL_AC'], powerLabel: 'Internal 100-240V AC',
    specialties: { aecChannels: 0, danteChannels: 0 },
    summary: '1RU 12x8 ProDSP digital audio matrix processor featuring 12 mic/line inputs, 8 line outputs, automixing, USB audio, and EXP expansion.'
  },
  {
    id: 'ext-142', manufacturer: 'Extron', model: 'DMP 128 FlexPlus C AT', category: 'DSPs',
    hdmiIn: 0, hdmiOut: 0, resolutionTier: '1080P60', resolutionLabel: '12x8 Flex-Input ProDSP Processor w/ AEC & Dante',
    transports: [], usbKvm: ['USB_AUDIO'], audioProtocols: ['Dante', 'AES67', 'USB_Audio'],
    physicalAudio: ['AEC', 'PHANTOM', 'ANALOG_8PLUS'],
    audioSummary: '12x Flex Mic/Line In (48V + 12x AEC), 8x Line Out, 64x64 Dante/AES67, USB Audio',
    control: ['RS232', 'GPIO'], formFactor: '1RU', rackUnits: 1, formLabel: '1RU Full Rack',
    power: ['INTERNAL_AC'], powerLabel: 'Internal 100-240V AC',
    specialties: { aecChannels: 12, danteChannels: 64 },
    summary: '1RU 12x8 ProDSP processor with 12 software-definable FlexInputs, 12 AEC channels, 64x64 Dante/AES67 networking, and USB audio.'
  },
  {
    id: 'ext-143', manufacturer: 'Extron', model: 'AXI 22 AT', category: 'DSPs',
    hdmiIn: 0, hdmiOut: 0, resolutionTier: '1080P60', resolutionLabel: '2x2 Dante / AES67 Analog Audio Expansion Interface',
    transports: [], usbKvm: [], audioProtocols: ['Dante', 'AES67'],
    physicalAudio: ['PHANTOM', 'ANALOG_4PLUS'],
    audioSummary: '2x Mic/Line In (48V Phantom) + 2x Balanced Line Out to 2x2 Dante / AES67',
    control: [], formFactor: 'SURFACE', rackUnits: 0, formLabel: '1/4 Rack / Compact Surface Box',
    power: ['POE'], powerLabel: 'PoE (802.3af) or 12V DC',
    specialties: { aecChannels: 0, danteChannels: 2 },
    summary: 'Compact PoE-powered 2-in/2-out analog-to-Dante/AES67 audio interface with 48V phantom power, front-panel gain controls, and 24-bit/96kHz converters.'
  },
  {
    id: 'ext-144', manufacturer: 'Extron', model: 'AXI 02 AT', category: 'DSPs',
    hdmiIn: 0, hdmiOut: 0, resolutionTier: '1080P60', resolutionLabel: '2-Output Dante / AES67 Analog & S/PDIF Interface',
    transports: [], usbKvm: [], audioProtocols: ['Dante', 'AES67'],
    physicalAudio: ['ANALOG_4PLUS'],
    audioSummary: '2x Balanced/Unbalanced Line Out + Mirrored Coax S/PDIF Out from Dante/AES67',
    control: [], formFactor: 'SURFACE', rackUnits: 0, formLabel: '1/8 Rack / Ultra-Compact Box',
    power: ['POE'], powerLabel: 'PoE (802.3af)',
    specialties: { aecChannels: 0, danteChannels: 2 },
    summary: 'Ultra-compact PoE-powered Dante/AES67 receiver extracting 2 channels of 24-bit/96kHz balanced analog line and mirrored S/PDIF digital audio.'
  },
  {
    id: 'ext-145', manufacturer: 'Extron', model: 'ACP 100', category: 'Control Processors',
    hdmiIn: 0, hdmiOut: 0, resolutionTier: '1080P60', resolutionLabel: '2-Gang Audio Control Panel w/ Rotary Volume Knob',
    transports: [], usbKvm: [], audioProtocols: [],
    physicalAudio: [], audioSummary: 'Controls DMP Plus / DTP CrossPoint DSP Volume & Presets via ACP Bus',
    control: ['GPIO'], formFactor: 'SURFACE', rackUnits: 0, formLabel: '2-Gang Decorator Wallplate (6 Buttons + Knob)',
    power: ['INTERNAL_AC'], powerLabel: '12V DC via DMP Plus ACP Bus',
    specialties: { serialPorts: 0, relayPorts: 0, controlSubnet: false },
    summary: '2-gang Audio Control Panel with 6 customizable dual-color backlit buttons and a rotary volume knob with LED level ring for DMP Plus DSPs.'
  },
  {
    id: 'ext-146', manufacturer: 'Extron', model: 'ACP 105 D / ACP 106 D', category: 'Control Processors',
    hdmiIn: 0, hdmiOut: 0, resolutionTier: '1080P60', resolutionLabel: '1-Gang Decorator Audio Control Panel (5 or 6 Buttons)',
    transports: [], usbKvm: [], audioProtocols: [],
    physicalAudio: [], audioSummary: 'Controls DMP Plus / DTP CrossPoint DSP Levels, Mutes & Macros via ACP Bus',
    control: ['GPIO'], formFactor: 'SURFACE', rackUnits: 0, formLabel: '1-Gang Decorator Wallplate (5 or 6 Buttons)',
    power: ['INTERNAL_AC'], powerLabel: '12V DC via DMP Plus ACP Bus',
    specialties: { serialPorts: 0, relayPorts: 0, controlSubnet: false },
    summary: 'Single-gang decorator Audio Control Panel (5-button ACP 105 D or 6-button ACP 106 D) connecting directly to the ACP bus on DMP Plus DSPs.'
  },
  {
    id: 'ext-147', manufacturer: 'Extron', model: 'ACP VC1 D', category: 'Control Processors',
    hdmiIn: 0, hdmiOut: 0, resolutionTier: '1080P60', resolutionLabel: '1-Gang Rotary Volume Audio Control Panel',
    transports: [], usbKvm: [], audioProtocols: [],
    physicalAudio: [], audioSummary: 'Dedicated Tactile DSP Volume Knob + Mute Button via ACP Bus',
    control: ['GPIO'], formFactor: 'SURFACE', rackUnits: 0, formLabel: '1-Gang Decorator Wallplate (Volume Knob + Mute)',
    power: ['INTERNAL_AC'], powerLabel: '12V DC via DMP Plus ACP Bus',
    specialties: { serialPorts: 0, relayPorts: 0, controlSubnet: false },
    summary: 'Single-gang decorator rotary volume control panel with LED level indicator and soft-touch mute button for Extron DMP Plus audio DSP systems.'
  },
  {
    id: 'ext-10', manufacturer: 'Extron', model: 'XPA U 1004 SB', category: 'Amplifiers',
    hdmiIn: 0, hdmiOut: 0, resolutionTier: '1080P60', resolutionLabel: 'Power Amplifier',
    transports: [], usbKvm: [], audioProtocols: [],
    physicalAudio: ['ANALOG_4PLUS', 'HIGH_Z_70V', 'LOW_Z'],
    audioSummary: '4x 100W @ 8Ω/4Ω or 70V/100V Selectable per Channel',
    control: ['GPIO'], formFactor: 'HALF_RACK', rackUnits: 1, formLabel: '1RU Half-Rack',
    power: ['INTERNAL_AC'], powerLabel: 'Internal 100-240V AC (ENERGY STAR)',
    specialties: { ampChannels: 4, ampWattage: 400, ampTopology: '70V/100V & Low-Z' },
    summary: 'Convection-cooled 4-channel 400W half-rack amplifier selectable per channel for 8Ω, 4Ω, 70V, or 100V speaker loads.'
  },
  {
    id: 'ext-11', manufacturer: 'Extron', model: 'XPA U 1002', category: 'Amplifiers',
    hdmiIn: 0, hdmiOut: 0, resolutionTier: '1080P60', resolutionLabel: 'Power Amplifier',
    transports: [], usbKvm: [], audioProtocols: [],
    physicalAudio: ['LOW_Z'], audioSummary: '2x 100W @ 4Ω / 8Ω (Bridgeable to 200W)',
    control: ['GPIO'], formFactor: 'HALF_RACK', rackUnits: 1, formLabel: '1RU Half-Rack',
    power: ['INTERNAL_AC'], powerLabel: 'Internal 100-240V AC',
    specialties: { ampChannels: 2, ampWattage: 200, ampTopology: 'Low-Z' },
    summary: 'Fanless 2-channel 100W/ch Low-Z commercial power amplifier in a compact 1U half-rack enclosure.'
  },
  {
    id: 'ext-12', manufacturer: 'Extron', model: 'IPCP Pro 360Q xi', category: 'Control Processors',
    hdmiIn: 0, hdmiOut: 0, resolutionTier: '1080P60', resolutionLabel: 'Control Processor',
    transports: [], usbKvm: [], audioProtocols: [],
    physicalAudio: [], audioSummary: 'No Audio I/O (Dedicated Control Engine)',
    control: ['RS232', 'RELAY', 'IR', 'GPIO', 'CONTROL_SUBNET'],
    formFactor: 'HALF_RACK', rackUnits: 1, formLabel: '1RU Half-Rack',
    power: ['POE'], powerLabel: 'PoE+ (802.3at)',
    specialties: { serialPorts: 3, relayPorts: 4, controlSubnet: true },
    summary: 'Quad-core IP Link Pro control processor with dedicated AV LAN port, 3 bidirectional RS-232 ports, 4 relays, and 4 Flex I/O.'
  },
  {
    id: 'ext-13', manufacturer: 'Extron', model: 'IPCP Pro 250 xi', category: 'Control Processors',
    hdmiIn: 0, hdmiOut: 0, resolutionTier: '1080P60', resolutionLabel: 'Control Processor',
    transports: [], usbKvm: [], audioProtocols: [],
    physicalAudio: [], audioSummary: 'No Audio I/O',
    control: ['RS232', 'RELAY', 'IR', 'GPIO'],
    formFactor: 'HALF_RACK', rackUnits: 1, formLabel: '1RU Half-Rack',
    power: ['POE'], powerLabel: 'PoE (802.3af)',
    specialties: { serialPorts: 2, relayPorts: 2, controlSubnet: false },
    summary: 'Compact half-rack IP Link Pro xi control processor with 2 serial ports, 1 IR/Serial, 2 relays, and 4 Flex I/O.'
  },
  {
    id: 'ext-14', manufacturer: 'Extron', model: 'NAV E 101', category: 'AVoIP',
    hdmiIn: 1, hdmiOut: 0, resolutionTier: '4K60_444', resolutionLabel: '4K/60 4:4:4 PURE3 1GbE',
    transports: ['HDMI', 'AVoIP_1G'], usbKvm: [], audioProtocols: ['AES67'],
    physicalAudio: [], audioSummary: 'HDMI Embedded + AES67 Network Audio Stream',
    control: ['CEC'], formFactor: 'SURFACE', rackUnits: 0, formLabel: 'Ultra-Compact Low-Profile Box',
    power: ['POE'], powerLabel: 'PoE (802.3af) or 12V DC',
    specialties: { avoipRole: 'Encoder', avoipBandwidth: '1GbE' },
    summary: 'Ultra-compact 1Gbps Pro AV over IP encoder transmitting visually lossless 4K/60 4:4:4 video and AES67 audio over standard Ethernet.'
  },
  {
    id: 'ext-15', manufacturer: 'Extron', model: 'NAV E 111', category: 'AVoIP',
    hdmiIn: 1, hdmiOut: 0, resolutionTier: '4K60_444', resolutionLabel: '4K/60 4:4:4 PURE3 1GbE',
    transports: ['HDMI', 'AVoIP_1G'], usbKvm: [], audioProtocols: ['AES67'],
    physicalAudio: ['ANALOG_4PLUS'], audioSummary: 'Stereo Analog Audio Embed + AES67 Stream',
    control: ['RS232', 'IR', 'CEC'], formFactor: 'SURFACE', rackUnits: 0, formLabel: 'Compact Surface / 1U Shelf',
    power: ['POE'], powerLabel: 'PoE (802.3af) or 12V DC',
    specialties: { avoipRole: 'Encoder', avoipBandwidth: '1GbE' },
    summary: '1Gbps NAV Pro AV over IP encoder adding balanced/unbalanced analog audio embedding and bidirectional RS-232/IR control.'
  },
  {
    id: 'ext-16', manufacturer: 'Extron', model: 'NAV E 201 D', category: 'AVoIP',
    hdmiIn: 1, hdmiOut: 1, resolutionTier: '4K60_444', resolutionLabel: '4K/60 4:4:4 PURE3 1GbE w/ Dante',
    transports: ['HDMI', 'AVoIP_1G'], usbKvm: [], audioProtocols: ['Dante', 'AES67'],
    physicalAudio: ['ANALOG_4PLUS'], audioSummary: 'Dante / AES67 Audio Embed & De-embed + Analog Line In',
    control: ['RS232', 'IR', 'CEC'], formFactor: 'HALF_RACK', rackUnits: 1, formLabel: '1RU Half-Rack',
    power: ['POE'], powerLabel: 'PoE+ (802.3at) or 12V DC',
    specialties: { avoipRole: 'Encoder', avoipBandwidth: '1GbE' },
    summary: '1Gbps NAV encoder featuring native Dante & AES67 audio networking, HDMI loop-through, analog audio input, and RS-232/IR.'
  },
  {
    id: 'ext-17', manufacturer: 'Extron', model: 'NAV E 401 D', category: 'AVoIP',
    hdmiIn: 3, hdmiOut: 1, resolutionTier: '4K60_444', resolutionLabel: '4K/60 4:4:4 4x1 Switcher-Encoder',
    transports: ['HDMI', 'USB-C', 'AVoIP_1G'], usbKvm: ['USB_HOST_SWITCH', 'USB_C_PD'],
    audioProtocols: ['Dante', 'AES67'], physicalAudio: ['ANALOG_4PLUS'],
    audioSummary: 'Dante / AES67 Audio + Analog Line In/Out',
    control: ['RS232', 'IR', 'CEC'], formFactor: 'HALF_RACK', rackUnits: 1, formLabel: '1RU Half-Rack / Under-Table',
    power: ['POE_PLUS_PLUS'], powerLabel: 'PoE++ (802.3bt) for 60W USB-C PD',
    specialties: { avoipRole: 'Encoder', avoipBandwidth: '1GbE' },
    summary: '4-input 1Gbps NAV switcher-encoder with 3x HDMI + 1x USB-C (60W PD), USB 2.0 KVM switching, and Dante/AES67 audio.'
  },
  {
    id: 'ext-18', manufacturer: 'Extron', model: 'NAV E 121 Wallplate', category: 'AVoIP',
    hdmiIn: 1, hdmiOut: 0, resolutionTier: '4K60_444', resolutionLabel: '4K/60 4:4:4 2-Gang Wallplate Encoder',
    transports: ['HDMI', 'AVoIP_1G'], usbKvm: [], audioProtocols: ['AES67'],
    physicalAudio: [], audioSummary: 'HDMI Embedded + AES67 Audio Stream',
    control: ['RS232', 'CEC'], formFactor: 'SURFACE', rackUnits: 0, formLabel: '2-Gang Decorator Wallplate',
    power: ['POE'], powerLabel: 'PoE (802.3af)',
    specialties: { avoipRole: 'Encoder', avoipBandwidth: '1GbE' },
    summary: 'Decorator-style 2-gang wallplate 1Gbps NAV encoder with front-panel HDMI input, RS-232 control, and PoE operation.'
  },
  {
    id: 'ext-19', manufacturer: 'Extron', model: 'NAV SD 101', category: 'AVoIP',
    hdmiIn: 0, hdmiOut: 1, resolutionTier: '4K60_444', resolutionLabel: '4K/60 4:4:4 Vector 4K Scaling Decoder',
    transports: ['HDMI', 'AVoIP_1G'], usbKvm: [], audioProtocols: ['AES67'],
    physicalAudio: [], audioSummary: 'HDMI Embedded + AES67 Receive',
    control: ['CEC'], formFactor: 'SURFACE', rackUnits: 0, formLabel: 'Ultra-Compact Behind-Display Box',
    power: ['POE'], powerLabel: 'PoE (802.3af) or 12V DC',
    specialties: { avoipRole: 'Decoder', avoipBandwidth: '1GbE' },
    summary: 'Compact behind-display 1Gbps NAV scaling decoder with Extron Vector 4K scaling and AES67 audio reception.'
  },
  {
    id: 'ext-20', manufacturer: 'Extron', model: 'NAV SD 111', category: 'AVoIP',
    hdmiIn: 0, hdmiOut: 1, resolutionTier: '4K60_444', resolutionLabel: '4K/60 4:4:4 Vector 4K Scaling Decoder',
    transports: ['HDMI', 'AVoIP_1G'], usbKvm: [], audioProtocols: ['AES67'],
    physicalAudio: ['ANALOG_4PLUS'], audioSummary: 'AES67 Receive + Analog Stereo Audio De-embed',
    control: ['RS232', 'IR', 'CEC'], formFactor: 'SURFACE', rackUnits: 0, formLabel: 'Compact Behind-Display / 1U Shelf',
    power: ['POE'], powerLabel: 'PoE (802.3af) or 12V DC',
    specialties: { avoipRole: 'Decoder', avoipBandwidth: '1GbE' },
    summary: '1Gbps NAV scaling decoder featuring analog stereo audio de-embedding and bidirectional RS-232/IR display control.'
  },
  {
    id: 'ext-21', manufacturer: 'Extron', model: 'NAV SD 121', category: 'AVoIP',
    hdmiIn: 0, hdmiOut: 1, resolutionTier: '4K60_444', resolutionLabel: '4K/60 4:4:4 Scaling Decoder + Video Wall',
    transports: ['HDMI', 'AVoIP_1G'], usbKvm: ['USB_HOST_SWITCH'], audioProtocols: ['AES67'],
    physicalAudio: ['ANALOG_4PLUS'], audioSummary: 'AES67 Receive + Balanced Stereo Line Out',
    control: ['RS232', 'IR', 'CEC'], formFactor: 'HALF_RACK', rackUnits: 1, formLabel: '1RU Half-Rack',
    power: ['POE'], powerLabel: 'PoE+ (802.3at) or 12V DC',
    specialties: { avoipRole: 'Decoder', avoipBandwidth: '1GbE' },
    summary: 'Full-featured 1Gbps NAV scaling decoder with integrated video wall processing, USB 2.0 KVM device routing, and AES67.'
  },
  {
    id: 'ext-22', manufacturer: 'Extron', model: 'NAV SD 201 D', category: 'AVoIP',
    hdmiIn: 0, hdmiOut: 1, resolutionTier: '4K60_444', resolutionLabel: '4K/60 4:4:4 Scaling Decoder w/ Dante',
    transports: ['HDMI', 'AVoIP_1G'], usbKvm: ['USB_HOST_SWITCH'], audioProtocols: ['Dante', 'AES67'],
    physicalAudio: ['ANALOG_4PLUS'], audioSummary: 'Dante / AES67 Audio + Balanced Stereo Line Out',
    control: ['RS232', 'IR', 'CEC'], formFactor: 'HALF_RACK', rackUnits: 1, formLabel: '1RU Half-Rack',
    power: ['POE'], powerLabel: 'PoE+ (802.3at) or 12V DC',
    specialties: { avoipRole: 'Decoder', avoipBandwidth: '1GbE' },
    summary: '1Gbps NAV scaling decoder equipped with native Dante & AES67 audio, video wall processor, and USB 2.0 KVM.'
  },
  {
    id: 'ext-23', manufacturer: 'Extron', model: 'NAV E 511', category: 'AVoIP',
    hdmiIn: 1, hdmiOut: 1, resolutionTier: '4K60_444', resolutionLabel: '4K/60 4:4:4 Uncompressed 10GbE',
    transports: ['HDMI', 'AVoIP_10G'], usbKvm: ['USB_HOST_SWITCH'],
    audioProtocols: ['AES67'], physicalAudio: ['ANALOG_4PLUS'],
    audioSummary: 'AES67 Audio + Analog Stereo Embed/De-embed',
    control: ['RS232', 'IR', 'CEC'], formFactor: 'HALF_RACK', rackUnits: 1, formLabel: '1RU Half-Rack',
    power: ['POE', 'INTERNAL_AC'], powerLabel: 'PoE+ or External 12V PSU',
    specialties: { avoipRole: 'Encoder', avoipBandwidth: '10GbE' },
    summary: 'Zero-latency 10Gbps fiber/copper NAV encoder with HDMI loop-through, analog audio, USB 2.0 KVM, and RS-232/IR.'
  },
  {
    id: 'ext-24', manufacturer: 'Extron', model: 'NAV SD 501', category: 'AVoIP',
    hdmiIn: 0, hdmiOut: 1, resolutionTier: '4K60_444', resolutionLabel: '4K/60 4:4:4 Uncompressed 10GbE Decoder',
    transports: ['HDMI', 'AVoIP_10G'], usbKvm: ['USB_HOST_SWITCH'],
    audioProtocols: ['AES67'], physicalAudio: [],
    audioSummary: 'HDMI Embedded + AES67 Receive',
    control: ['RS232', 'IR', 'CEC'], formFactor: 'HALF_RACK', rackUnits: 1, formLabel: '1RU Half-Rack',
    power: ['POE', 'INTERNAL_AC'], powerLabel: 'PoE+ or External 12V PSU',
    specialties: { avoipRole: 'Decoder', avoipBandwidth: '10GbE' },
    summary: 'Zero-frame-latency 10Gbps fiber/copper NAV scaling decoder with Vector 4K scaling, video wall support, and USB 2.0 KVM.'
  },
  {
    id: 'ext-25', manufacturer: 'Extron', model: 'NAV SD 511', category: 'AVoIP',
    hdmiIn: 0, hdmiOut: 1, resolutionTier: '4K60_444', resolutionLabel: '4K/60 4:4:4 Uncompressed 10GbE Decoder',
    transports: ['HDMI', 'AVoIP_10G'], usbKvm: ['USB_HOST_SWITCH'],
    audioProtocols: ['AES67'], physicalAudio: ['ANALOG_4PLUS'],
    audioSummary: 'AES67 Receive + Balanced Analog Stereo De-embed',
    control: ['RS232', 'IR', 'CEC'], formFactor: 'HALF_RACK', rackUnits: 1, formLabel: '1RU Half-Rack',
    power: ['POE', 'INTERNAL_AC'], powerLabel: 'PoE+ or External 12V PSU',
    specialties: { avoipRole: 'Decoder', avoipBandwidth: '10GbE' },
    summary: '10Gbps fiber/copper NAV scaling decoder adding balanced stereo analog audio de-embedding and RS-232/IR display control.'
  },
  {
    id: 'ext-26', manufacturer: 'Extron', model: 'NAVigator', category: 'Control Processors',
    hdmiIn: 0, hdmiOut: 0, resolutionTier: '1080P60', resolutionLabel: 'NAV Pro AVoIP System Manager',
    transports: ['AVoIP_1G', 'AVoIP_10G'], usbKvm: [], audioProtocols: [],
    physicalAudio: [], audioSummary: 'Manages AES67 / Dante Breakaway Audio Routing Across NAV Endpoints',
    control: ['CONTROL_SUBNET'], formFactor: '1RU', rackUnits: 1, formLabel: '1RU Full Rack',
    power: ['INTERNAL_AC', 'REDUNDANT_PSU'], powerLabel: 'Internal AC (Optional Redundant PSU)',
    specialties: { serialPorts: 0, relayPorts: 0, controlSubnet: true },
    summary: 'Dedicated 1RU hardware appliance for centralized configuration, matrix tie-line routing, and monitoring of up to 240+ NAV endpoints.'
  },
  {
    id: 'ext-27', manufacturer: 'Extron', model: 'NAV E 101 DTP', category: 'AVoIP',
    hdmiIn: 0, hdmiOut: 0, resolutionTier: '4K60_444', resolutionLabel: '4K/60 4:4:4 DTP / XTP to 1GbE NAV Encoder',
    transports: ['HDBaseT', 'AVoIP_1G'], usbKvm: [], audioProtocols: ['AES67'],
    physicalAudio: [], audioSummary: 'Bridges DTP / XTP Twisted-Pair Transmitter Audio & Video to NAV + AES67',
    control: ['RS232', 'IR', 'CEC'], formFactor: 'SURFACE', rackUnits: 0, formLabel: 'Compact Surface / 1U Shelf',
    power: ['POE', 'INTERNAL_AC'], powerLabel: 'PoE+ (802.3at) or 12V DC (Remote Powers DTP TX)',
    specialties: { avoipRole: 'Encoder', avoipBandwidth: '1GbE' },
    summary: '1Gbps NAV Pro AV over IP encoder with a DTP/XTP twisted-pair input that bridges remote DTP wallplates and transmitters directly onto a 1GbE NAV network.'
  },
  {
    id: 'ext-28', manufacturer: 'Extron', model: 'NAV SD 101 DTP', category: 'AVoIP',
    hdmiIn: 0, hdmiOut: 1, resolutionTier: '4K60_444', resolutionLabel: '4K/60 4:4:4 Scaling Decoder w/ HDMI & DTP Out',
    transports: ['HDMI', 'HDBaseT', 'AVoIP_1G'], usbKvm: [], audioProtocols: ['AES67'],
    physicalAudio: ['ANALOG_4PLUS'], audioSummary: 'AES67 Receive + Analog Stereo De-embed + DTP Audio Output',
    control: ['RS232', 'IR', 'CEC'], formFactor: 'HALF_RACK', rackUnits: 1, formLabel: '1RU Half-Rack',
    power: ['POE', 'INTERNAL_AC'], powerLabel: 'PoE+ (802.3at) or 12V DC (Powers DTP RX)',
    specialties: { avoipRole: 'Decoder', avoipBandwidth: '1GbE' },
    summary: '1Gbps NAV Vector 4K scaling decoder featuring simultaneous HDMI and DTP twisted-pair outputs to feed remote DTP receivers up to 330 ft away.'
  },
  {
    id: 'ext-29', manufacturer: 'Extron', model: 'NAV E 501 DTP', category: 'AVoIP',
    hdmiIn: 0, hdmiOut: 0, resolutionTier: '4K60_444', resolutionLabel: '4K/60 4:4:4 DTP / XTP to 10GbE NAV Encoder',
    transports: ['HDBaseT', 'AVoIP_10G'], usbKvm: ['USB_HOST_SWITCH'], audioProtocols: ['AES67'],
    physicalAudio: [], audioSummary: 'Bridges DTP / XTP Twisted-Pair Audio & Video to 10GbE NAV + AES67',
    control: ['RS232', 'IR', 'CEC'], formFactor: 'HALF_RACK', rackUnits: 1, formLabel: '1RU Half-Rack',
    power: ['POE', 'INTERNAL_AC'], powerLabel: 'PoE+ or External 12V PSU (Powers DTP TX)',
    specialties: { avoipRole: 'Encoder', avoipBandwidth: '10GbE' },
    summary: 'Zero-frame-latency 10Gbps fiber/copper NAV encoder with a DTP/XTP input for integrating long-haul twisted-pair transmitters into a 10G NAV matrix.'
  },
  {
    id: 'ext-30', manufacturer: 'Extron', model: 'NAV SD 501 DTP', category: 'AVoIP',
    hdmiIn: 0, hdmiOut: 1, resolutionTier: '4K60_444', resolutionLabel: '4K/60 4:4:4 10GbE Decoder w/ HDMI & DTP Out',
    transports: ['HDMI', 'HDBaseT', 'AVoIP_10G'], usbKvm: ['USB_HOST_SWITCH'], audioProtocols: ['AES67'],
    physicalAudio: ['ANALOG_4PLUS'], audioSummary: 'AES67 Receive + Analog Stereo Line Out + DTP Output',
    control: ['RS232', 'IR', 'CEC'], formFactor: 'HALF_RACK', rackUnits: 1, formLabel: '1RU Half-Rack',
    power: ['POE', 'INTERNAL_AC'], powerLabel: 'PoE+ or External 12V PSU (Powers DTP RX)',
    specialties: { avoipRole: 'Decoder', avoipBandwidth: '10GbE' },
    summary: 'Zero-latency 10Gbps fiber/copper NAV Vector 4K scaling decoder with simultaneous HDMI and DTP twisted-pair outputs, USB 2.0 KVM, and AES67.'
  },
  {
    id: 'ext-31', manufacturer: 'Extron', model: 'NAV E 401', category: 'AVoIP',
    hdmiIn: 3, hdmiOut: 1, resolutionTier: '4K60_444', resolutionLabel: '4K/60 4:4:4 4x1 HDMI/USB-C 1GbE Switcher-Encoder',
    transports: ['HDMI', 'USB-C', 'AVoIP_1G'], usbKvm: ['USB_HOST_SWITCH', 'USB_C_PD'],
    audioProtocols: ['AES67'], physicalAudio: ['ANALOG_4PLUS'],
    audioSummary: 'AES67 Network Audio + Stereo Balanced/Unbalanced Line In/Out',
    control: ['RS232', 'IR', 'CEC'], formFactor: 'HALF_RACK', rackUnits: 1, formLabel: '1RU Half-Rack / Under-Table',
    power: ['POE_PLUS_PLUS', 'INTERNAL_AC'], powerLabel: 'PoE++ (802.3bt) for 60W USB-C PD',
    specialties: { avoipRole: 'Encoder', avoipBandwidth: '1GbE' },
    summary: '4-input 1Gbps NAV switcher-encoder with 3x HDMI + 1x USB-C (60W PD charging), local HDMI loop-out, USB 2.0 KVM switching, and AES67 audio.'
  },
  {
    id: 'ext-32', manufacturer: 'Extron', model: 'NAV E 211 D', category: 'AVoIP',
    hdmiIn: 2, hdmiOut: 0, resolutionTier: '4K60_444', resolutionLabel: '4K/60 4:4:4 Dual-HDMI 1GbE Encoder w/ Dante',
    transports: ['HDMI', 'AVoIP_1G'], usbKvm: ['USB_HOST_SWITCH'],
    audioProtocols: ['Dante', 'AES67'], physicalAudio: ['ANALOG_4PLUS'],
    audioSummary: 'Native Dante / AES67 Embed & De-embed + Analog Stereo Line In',
    control: ['RS232', 'IR', 'CEC'], formFactor: 'HALF_RACK', rackUnits: 1, formLabel: '1RU Half-Rack',
    power: ['POE'], powerLabel: 'PoE+ (802.3at) or 12V DC',
    specialties: { avoipRole: 'Encoder', avoipBandwidth: '1GbE' },
    summary: '2x1 auto-switching 1Gbps NAV encoder featuring dual HDMI inputs, native Dante & AES67 audio networking, USB 2.0 KVM, and RS-232/IR.'
  },
  {
    id: 'ext-33', manufacturer: 'Extron', model: 'NAV E 211', category: 'AVoIP',
    hdmiIn: 2, hdmiOut: 0, resolutionTier: '4K60_444', resolutionLabel: '4K/60 4:4:4 Dual-HDMI 1GbE Auto-Switch Encoder',
    transports: ['HDMI', 'AVoIP_1G'], usbKvm: ['USB_HOST_SWITCH'],
    audioProtocols: ['AES67'], physicalAudio: ['ANALOG_4PLUS'],
    audioSummary: 'AES67 Network Audio Stream + Stereo Analog Audio Input',
    control: ['RS232', 'IR', 'CEC'], formFactor: 'HALF_RACK', rackUnits: 1, formLabel: '1RU Half-Rack',
    power: ['POE'], powerLabel: 'PoE+ (802.3at) or 12V DC',
    specialties: { avoipRole: 'Encoder', avoipBandwidth: '1GbE' },
    summary: '2-input 1Gbps NAV Pro AV over IP auto-switching encoder with dual HDMI inputs, analog audio embedding, USB 2.0 KVM, and AES67.'
  },
  {
    id: 'ext-34', manufacturer: 'Extron', model: 'NAV E 121 D', category: 'AVoIP',
    hdmiIn: 1, hdmiOut: 1, resolutionTier: '4K60_444', resolutionLabel: '4K/60 4:4:4 1GbE Encoder w/ Dante & Loop-Out',
    transports: ['HDMI', 'AVoIP_1G'], usbKvm: [],
    audioProtocols: ['Dante', 'AES67'], physicalAudio: [],
    audioSummary: 'Native Dante / AES67 Audio Stream + HDMI Loop-Through',
    control: ['RS232', 'CEC'], formFactor: 'SURFACE', rackUnits: 0, formLabel: 'Low-Profile Surface / 1U Shelf',
    power: ['POE'], powerLabel: 'PoE (802.3af) or 12V DC',
    specialties: { avoipRole: 'Encoder', avoipBandwidth: '1GbE' },
    summary: 'Compact 1Gbps NAV encoder combining HDMI loop-through, RS-232/CEC display control, and native Dante/AES67 audio networking.'
  },
  {
    id: 'ext-35', manufacturer: 'Extron', model: 'NAV E 111 D', category: 'AVoIP',
    hdmiIn: 1, hdmiOut: 0, resolutionTier: '4K60_444', resolutionLabel: '4K/60 4:4:4 1GbE Encoder w/ Dante & Analog In',
    transports: ['HDMI', 'AVoIP_1G'], usbKvm: [],
    audioProtocols: ['Dante', 'AES67'], physicalAudio: ['ANALOG_4PLUS'],
    audioSummary: 'Native Dante / AES67 + Balanced/Unbalanced Analog Audio Input',
    control: ['RS232', 'IR', 'CEC'], formFactor: 'SURFACE', rackUnits: 0, formLabel: 'Compact Surface / 1U Shelf',
    power: ['POE'], powerLabel: 'PoE (802.3af) or 12V DC',
    specialties: { avoipRole: 'Encoder', avoipBandwidth: '1GbE' },
    summary: '1Gbps NAV encoder adding native Dante/AES67 audio networking, analog stereo audio embedding, and RS-232/IR control.'
  },
  {
    id: 'ext-36', manufacturer: 'Extron', model: 'NAV SD 111 D', category: 'AVoIP',
    hdmiIn: 0, hdmiOut: 1, resolutionTier: '4K60_444', resolutionLabel: '4K/60 4:4:4 Scaling Decoder w/ Dante & Analog Out',
    transports: ['HDMI', 'AVoIP_1G'], usbKvm: [],
    audioProtocols: ['Dante', 'AES67'], physicalAudio: ['ANALOG_4PLUS'],
    audioSummary: 'Native Dante / AES67 Receive + Analog Stereo Audio De-embed',
    control: ['RS232', 'IR', 'CEC'], formFactor: 'SURFACE', rackUnits: 0, formLabel: 'Compact Behind-Display / 1U Shelf',
    power: ['POE'], powerLabel: 'PoE (802.3af) or 12V DC',
    specialties: { avoipRole: 'Decoder', avoipBandwidth: '1GbE' },
    summary: 'Compact behind-display 1Gbps NAV Vector 4K scaling decoder with native Dante/AES67 reception, analog audio out, and RS-232/IR control.'
  },
  {
    id: 'ext-37', manufacturer: 'Extron', model: 'NAV E 121 D Wallplate', category: 'AVoIP',
    hdmiIn: 1, hdmiOut: 0, resolutionTier: '4K60_444', resolutionLabel: '4K/60 4:4:4 2-Gang Wallplate Encoder w/ Dante',
    transports: ['HDMI', 'AVoIP_1G'], usbKvm: [],
    audioProtocols: ['Dante', 'AES67'], physicalAudio: [],
    audioSummary: 'HDMI Embedded + Native Dante / AES67 Network Audio Stream',
    control: ['RS232', 'CEC'], formFactor: 'SURFACE', rackUnits: 0, formLabel: '2-Gang Decorator Wallplate',
    power: ['POE'], powerLabel: 'PoE (802.3af)',
    specialties: { avoipRole: 'Encoder', avoipBandwidth: '1GbE' },
    summary: '2-gang decorator wallplate 1Gbps NAV encoder featuring HDMI input, RS-232 control, PoE operation, and native Dante/AES67 audio.'
  },
  {
    id: 'ext-38', manufacturer: 'Extron', model: 'NAV E 201 D Wallplate', category: 'AVoIP',
    hdmiIn: 1, hdmiOut: 0, resolutionTier: '4K60_444', resolutionLabel: '4K/60 4:4:4 2-Gang HDMI + USB-C Wallplate w/ Dante',
    transports: ['HDMI', 'USB-C', 'AVoIP_1G'], usbKvm: ['USB_HOST_SWITCH'],
    audioProtocols: ['Dante', 'AES67'], physicalAudio: [],
    audioSummary: 'HDMI / USB-C Digital Audio + Native Dante / AES67 Stream',
    control: ['RS232', 'CEC'], formFactor: 'SURFACE', rackUnits: 0, formLabel: '2-Gang Decorator Wallplate',
    power: ['POE'], powerLabel: 'PoE+ (802.3at)',
    specialties: { avoipRole: 'Encoder', avoipBandwidth: '1GbE' },
    summary: '2-gang decorator wallplate 1Gbps NAV auto-switching encoder with HDMI and USB-C inputs, USB 2.0 KVM, and native Dante/AES67 audio.'
  },
  {
    id: 'ext-39', manufacturer: 'Extron', model: 'NAV E 501 Fiber', category: 'AVoIP',
    hdmiIn: 1, hdmiOut: 1, resolutionTier: '4K60_444', resolutionLabel: '4K/60 4:4:4 Uncompressed 10GbE Optical Fiber Encoder',
    transports: ['HDMI', 'AVoIP_10G'], usbKvm: ['USB_HOST_SWITCH'],
    audioProtocols: ['AES67'], physicalAudio: [],
    audioSummary: 'HDMI Embedded + AES67 Audio over 10GbE Multimode/Singlemode Fiber',
    control: ['RS232', 'IR', 'CEC'], formFactor: 'HALF_RACK', rackUnits: 1, formLabel: '1RU Half-Rack',
    power: ['INTERNAL_AC'], powerLabel: 'External 12V DC PSU (SFP+ Fiber)',
    specialties: { avoipRole: 'Encoder', avoipBandwidth: '10GbE' },
    summary: 'Zero-frame-latency 10Gbps optical fiber NAV encoder transmitting uncompressed 4K60 4:4:4 video, USB 2.0 KVM, and AES67 up to 10 km.'
  },
  {
    id: 'ext-40', manufacturer: 'Extron', model: 'NAV SD 501 Fiber', category: 'AVoIP',
    hdmiIn: 0, hdmiOut: 1, resolutionTier: '4K60_444', resolutionLabel: '4K/60 4:4:4 Uncompressed 10GbE Optical Fiber Decoder',
    transports: ['HDMI', 'AVoIP_10G'], usbKvm: ['USB_HOST_SWITCH'],
    audioProtocols: ['AES67'], physicalAudio: [],
    audioSummary: 'AES67 Receive + HDMI Embedded Output over 10GbE Fiber',
    control: ['RS232', 'IR', 'CEC'], formFactor: 'HALF_RACK', rackUnits: 1, formLabel: '1RU Half-Rack',
    power: ['INTERNAL_AC'], powerLabel: 'External 12V DC PSU (SFP+ Fiber)',
    specialties: { avoipRole: 'Decoder', avoipBandwidth: '10GbE' },
    summary: 'Zero-latency 10Gbps optical fiber NAV Vector 4K scaling decoder with video wall processing, USB 2.0 KVM, and AES67 audio.'
  },
  {
    id: 'ext-41', manufacturer: 'Extron', model: 'NAV E 511 Fiber', category: 'AVoIP',
    hdmiIn: 1, hdmiOut: 1, resolutionTier: '4K60_444', resolutionLabel: '4K/60 4:4:4 10GbE Optical Fiber Encoder w/ Analog Audio',
    transports: ['HDMI', 'AVoIP_10G'], usbKvm: ['USB_HOST_SWITCH'],
    audioProtocols: ['AES67'], physicalAudio: ['ANALOG_4PLUS'],
    audioSummary: 'AES67 Audio + Stereo Analog Audio Embed/De-embed over 10GbE Fiber',
    control: ['RS232', 'IR', 'CEC'], formFactor: 'HALF_RACK', rackUnits: 1, formLabel: '1RU Half-Rack',
    power: ['INTERNAL_AC'], powerLabel: 'External 12V DC PSU (SFP+ Fiber)',
    specialties: { avoipRole: 'Encoder', avoipBandwidth: '10GbE' },
    summary: '10Gbps optical fiber NAV encoder adding balanced/unbalanced stereo analog audio embedding/de-embedding and USB 2.0 KVM.'
  },
  {
    id: 'ext-42', manufacturer: 'Extron', model: 'NAV SD 511 Fiber', category: 'AVoIP',
    hdmiIn: 0, hdmiOut: 1, resolutionTier: '4K60_444', resolutionLabel: '4K/60 4:4:4 10GbE Optical Fiber Decoder w/ Analog Out',
    transports: ['HDMI', 'AVoIP_10G'], usbKvm: ['USB_HOST_SWITCH'],
    audioProtocols: ['AES67'], physicalAudio: ['ANALOG_4PLUS'],
    audioSummary: 'AES67 Receive + Balanced Stereo Analog Audio De-embed',
    control: ['RS232', 'IR', 'CEC'], formFactor: 'HALF_RACK', rackUnits: 1, formLabel: '1RU Half-Rack',
    power: ['INTERNAL_AC'], powerLabel: 'External 12V DC PSU (SFP+ Fiber)',
    specialties: { avoipRole: 'Decoder', avoipBandwidth: '10GbE' },
    summary: '10Gbps optical fiber NAV Vector 4K scaling decoder featuring analog stereo audio de-embedding, video wall support, and USB 2.0 KVM.'
  },
  {
    id: 'ext-43', manufacturer: 'Extron', model: 'NAVigator 48', category: 'Control Processors',
    hdmiIn: 0, hdmiOut: 0, resolutionTier: '1080P60', resolutionLabel: 'NAV Pro AVoIP System Manager (48 Endpoints)',
    transports: ['AVoIP_1G', 'AVoIP_10G'], usbKvm: [], audioProtocols: [],
    physicalAudio: [], audioSummary: 'Manages Matrix Video, USB KVM & AES67/Dante Audio for 48 Endpoints',
    control: ['CONTROL_SUBNET'], formFactor: '1RU', rackUnits: 1, formLabel: '1RU Full Rack',
    power: ['INTERNAL_AC'], powerLabel: 'Internal 100-240V AC',
    specialties: { serialPorts: 0, relayPorts: 0, controlSubnet: true },
    summary: '1RU hardware appliance providing centralized deployment, diagnostics, and tie-line matrix switching for up to 48 NAV endpoints.'
  },
  {
    id: 'ext-44', manufacturer: 'Extron', model: 'NAVigator 96', category: 'Control Processors',
    hdmiIn: 0, hdmiOut: 0, resolutionTier: '1080P60', resolutionLabel: 'NAV Pro AVoIP System Manager (96 Endpoints)',
    transports: ['AVoIP_1G', 'AVoIP_10G'], usbKvm: [], audioProtocols: [],
    physicalAudio: [], audioSummary: 'Manages Matrix Video, USB KVM & AES67/Dante Audio for 96 Endpoints',
    control: ['CONTROL_SUBNET'], formFactor: '1RU', rackUnits: 1, formLabel: '1RU Full Rack',
    power: ['INTERNAL_AC'], powerLabel: 'Internal 100-240V AC',
    specialties: { serialPorts: 0, relayPorts: 0, controlSubnet: true },
    summary: '1RU hardware appliance for centralized configuration, monitoring, and matrix switching across up to 96 1G and 10G NAV endpoints.'
  },
  {
    id: 'ext-45', manufacturer: 'Extron', model: 'DMP 128 FlexPlus C V AT', category: 'DSPs',
    hdmiIn: 0, hdmiOut: 0, resolutionTier: '1080P60', resolutionLabel: '12x8 Flex-Input ProDSP Conferencing Processor',
    transports: [], usbKvm: ['USB_AUDIO'], audioProtocols: ['Dante', 'AES67', 'USB_Audio'],
    physicalAudio: ['AEC', 'PHANTOM', 'ANALOG_8PLUS'],
    audioSummary: '12x Flex Mic/Line In (48V + 12x AEC), 8x Line Out, 64x64 Dante/AES67, VoIP, USB Audio',
    control: ['RS232', 'GPIO'], formFactor: '1RU', rackUnits: 1, formLabel: '1RU Full Rack',
    power: ['INTERNAL_AC'], powerLabel: 'Internal 100-240V AC',
    specialties: { aecChannels: 12, danteChannels: 64 },
    summary: 'Next-gen 12x8 ProDSP digital matrix processor with 12 software-definable Flex inputs, 12 AEC channels, 64x64 Dante/AES67, VoIP, and USB audio.'
  },
  {
    id: 'ext-46', manufacturer: 'Extron', model: 'DMP 44 xi', category: 'DSPs',
    hdmiIn: 0, hdmiOut: 0, resolutionTier: '1080P60', resolutionLabel: 'Compact 4x4 ProDSP Digital Matrix Processor',
    transports: [], usbKvm: [], audioProtocols: [],
    physicalAudio: ['PHANTOM', 'ANALOG_4PLUS'],
    audioSummary: '4x Mic/Line In (48V Phantom), 4x Balanced Line Out, 4x4 Matrix DSP',
    control: ['RS232'], formFactor: 'HALF_RACK', rackUnits: 1, formLabel: '1/4 Rack / Compact Surface',
    power: ['INTERNAL_AC'], powerLabel: 'External 12V DC PSU',
    specialties: { aecChannels: 0, danteChannels: 0 },
    summary: 'Ultra-compact 4x4 ProDSP digital matrix mixer with 48V phantom power, auto-mixing, ducking, and RS-232 control for small spaces.'
  },
  {
    id: 'ext-47', manufacturer: 'Extron', model: 'AXI 22 AT D Plus', category: 'DSPs',
    hdmiIn: 0, hdmiOut: 0, resolutionTier: '1080P60', resolutionLabel: '2x2 Dante Audio Decorator Wallplate Interface',
    transports: [], usbKvm: [], audioProtocols: ['Dante', 'AES67'],
    physicalAudio: ['PHANTOM', 'ANALOG_4PLUS'],
    audioSummary: '2x Mic/Line In (48V Phantom) + 2x Line Out to 2x2 Dante / AES67',
    control: [], formFactor: 'SURFACE', rackUnits: 0, formLabel: '1-Gang Decorator Wallplate',
    power: ['POE'], powerLabel: 'PoE (802.3af)',
    specialties: { aecChannels: 0, danteChannels: 2 },
    summary: 'PoE-powered 1-gang decorator wallplate interface converting 2 mic/line inputs (48V phantom) and 2 line outputs onto a Dante/AES67 network.'
  },
  {
    id: 'ext-48', manufacturer: 'Extron', model: 'AXI 44 AT', category: 'DSPs',
    hdmiIn: 0, hdmiOut: 0, resolutionTier: '1080P60', resolutionLabel: '4x4 Dante / AES67 Analog Audio Interface',
    transports: [], usbKvm: [], audioProtocols: ['Dante', 'AES67'],
    physicalAudio: ['PHANTOM', 'ANALOG_4PLUS'],
    audioSummary: '4x Mic/Line In (48V Phantom) + 4x Balanced Line Out to 4x4 Dante / AES67',
    control: [], formFactor: 'HALF_RACK', rackUnits: 1, formLabel: '1/4 Rack / Under-Table Box',
    power: ['POE'], powerLabel: 'PoE (802.3af) or 12V DC',
    specialties: { aecChannels: 0, danteChannels: 4 },
    summary: 'Compact 4-in/4-out analog-to-Dante/AES67 audio network interface with 48V phantom power and 24-bit/96kHz conversion.'
  },
  {
    id: 'ext-49', manufacturer: 'Extron', model: 'AXI 016', category: 'DSPs',
    hdmiIn: 0, hdmiOut: 0, resolutionTier: '1080P60', resolutionLabel: '16-Channel Analog Line Output Expansion Interface',
    transports: [], usbKvm: [], audioProtocols: [],
    physicalAudio: ['ANALOG_8PLUS'],
    audioSummary: '16x Balanced/Unbalanced Line Outputs via EXP Port for DMP 128 Plus',
    control: [], formFactor: '1RU', rackUnits: 1, formLabel: '1RU Full Rack',
    power: ['INTERNAL_AC'], powerLabel: 'Internal 100-240V AC',
    specialties: { aecChannels: 0, danteChannels: 0 },
    summary: '1RU 16-channel analog audio output expansion interface connecting directly to DMP 128 Plus/FlexPlus DSPs for multi-zone distribution.'
  },
  {
    id: 'ext-50', manufacturer: 'Extron', model: 'BT 100 AT D', category: 'DSPs',
    hdmiIn: 0, hdmiOut: 0, resolutionTier: '1080P60', resolutionLabel: 'Bluetooth to Dante Audio Decorator Wallplate',
    transports: [], usbKvm: [], audioProtocols: ['Dante', 'AES67'],
    physicalAudio: [],
    audioSummary: 'Bidirectional Bluetooth 5.0 Wireless Audio Bridge to 2x2 Dante / AES67',
    control: [], formFactor: 'SURFACE', rackUnits: 0, formLabel: '1-Gang Decorator Wallplate',
    power: ['POE'], powerLabel: 'PoE (802.3af)',
    specialties: { aecChannels: 0, danteChannels: 2 },
    summary: 'PoE-powered 1-gang decorator wallplate interface bridging mobile device Bluetooth audio directly into a Dante or AES67 network.'
  },
  {
    id: 'ext-51', manufacturer: 'Extron', model: 'NetPA U 1002', category: 'Amplifiers',
    hdmiIn: 0, hdmiOut: 0, resolutionTier: '1080P60', resolutionLabel: '2x 100W Dante Network Power Amplifier',
    transports: [], usbKvm: [], audioProtocols: ['Dante', 'AES67'],
    physicalAudio: ['ANALOG_4PLUS', 'LOW_Z'],
    audioSummary: '2x 100W @ 4Ω/8Ω (Bridgeable to 200W) + 2x2 Dante/AES67 + 2x Line In & DSP',
    control: ['GPIO'], formFactor: 'HALF_RACK', rackUnits: 1, formLabel: '1RU Half-Rack',
    power: ['INTERNAL_AC'], powerLabel: 'Internal 100-240V AC (Convection-Cooled)',
    specialties: { ampChannels: 2, ampWattage: 200, ampTopology: 'Low-Z' },
    summary: 'Fanless 1RU half-rack 2-channel 200W Dante/AES67 network amplifier with onboard DSP and 2 local line inputs.'
  },
  {
    id: 'ext-52', manufacturer: 'Extron', model: 'NetPA U 1004', category: 'Amplifiers',
    hdmiIn: 0, hdmiOut: 0, resolutionTier: '1080P60', resolutionLabel: '4x 100W Dante Network Power Amplifier',
    transports: [], usbKvm: [], audioProtocols: ['Dante', 'AES67'],
    physicalAudio: ['ANALOG_4PLUS', 'LOW_Z'],
    audioSummary: '4x 100W @ 4Ω/8Ω (400W Total) + 4x4 Dante/AES67 + 4x Line In & DSP',
    control: ['GPIO'], formFactor: 'HALF_RACK', rackUnits: 1, formLabel: '1RU Half-Rack',
    power: ['INTERNAL_AC'], powerLabel: 'Internal 100-240V AC (Convection-Cooled)',
    specialties: { ampChannels: 4, ampWattage: 400, ampTopology: 'Low-Z' },
    summary: 'Convection-cooled 1RU half-rack 4-channel 400W Dante/AES67 network amplifier featuring onboard DSP and 4 analog line inputs.'
  },
  {
    id: 'ext-53', manufacturer: 'Extron', model: 'NetPA U 2002 SB', category: 'Amplifiers',
    hdmiIn: 0, hdmiOut: 0, resolutionTier: '1080P60', resolutionLabel: '2x 200W 70V/100V & Low-Z Dante Amplifier',
    transports: [], usbKvm: [], audioProtocols: ['Dante', 'AES67'],
    physicalAudio: ['ANALOG_4PLUS', 'HIGH_Z_70V', 'LOW_Z'],
    audioSummary: '2x 200W @ 4Ω/8Ω/70V/100V (400W Total) + Dante/AES67 + Line In & DSP',
    control: ['GPIO'], formFactor: 'HALF_RACK', rackUnits: 1, formLabel: '1RU Half-Rack',
    power: ['INTERNAL_AC'], powerLabel: 'Internal 100-240V AC (Convection-Cooled)',
    specialties: { ampChannels: 2, ampWattage: 400, ampTopology: '70V/100V & Low-Z' },
    summary: 'Fanless half-rack 2-channel 400W Dante/AES67 amplifier selectable per channel for 8Ω, 4Ω, 70V, or 100V speaker loads.'
  },
  {
    id: 'ext-54', manufacturer: 'Extron', model: 'NetPA U 2004 FX', category: 'Amplifiers',
    hdmiIn: 0, hdmiOut: 0, resolutionTier: '1080P60', resolutionLabel: '4x 200W FlexPower Dante Network Amplifier',
    transports: [], usbKvm: [], audioProtocols: ['Dante', 'AES67'],
    physicalAudio: ['ANALOG_4PLUS', 'HIGH_Z_70V', 'LOW_Z'],
    audioSummary: '4x 200W (800W FlexPower) @ 4Ω/8Ω/70V/100V + Dante/AES67 + DSP',
    control: ['GPIO'], formFactor: '1RU', rackUnits: 1, formLabel: '1RU Full Rack',
    power: ['INTERNAL_AC'], powerLabel: 'Internal 100-240V AC',
    specialties: { ampChannels: 4, ampWattage: 800, ampTopology: '70V/100V & Low-Z' },
    summary: '1RU 4-channel 800W Dante/AES67 network amplifier with FlexPower asymmetric channel power allocation across Low-Z and 70V/100V.'
  },
  {
    id: 'ext-55', manufacturer: 'Extron', model: 'NetPA U 4004 FX', category: 'Amplifiers',
    hdmiIn: 0, hdmiOut: 0, resolutionTier: '1080P60', resolutionLabel: '4x 400W High-Power Dante Network Amplifier',
    transports: [], usbKvm: [], audioProtocols: ['Dante', 'AES67'],
    physicalAudio: ['ANALOG_4PLUS', 'HIGH_Z_70V', 'LOW_Z'],
    audioSummary: '4x 400W (1600W FlexPower) @ 4Ω/8Ω/70V/100V + Dante/AES67 + DSP',
    control: ['GPIO'], formFactor: '1RU', rackUnits: 1, formLabel: '1RU Full Rack',
    power: ['INTERNAL_AC'], powerLabel: 'Internal 100-240V AC',
    specialties: { ampChannels: 4, ampWattage: 1600, ampTopology: '70V/100V & Low-Z' },
    summary: 'High-power 1RU 4-channel 1600W Dante/AES67 network amplifier with FlexPower technology, onboard DSP, and 4 local analog inputs.'
  },
  {
    id: 'ext-56', manufacturer: 'Extron', model: 'NetPA U 8001 SUB', category: 'Amplifiers',
    hdmiIn: 0, hdmiOut: 0, resolutionTier: '1080P60', resolutionLabel: '800W Mono Subwoofer Dante Network Amplifier',
    transports: [], usbKvm: [], audioProtocols: ['Dante', 'AES67'],
    physicalAudio: ['LOW_Z'],
    audioSummary: '1x 800W @ 2Ω/4Ω/8Ω Dedicated Subwoofer Output + Dante/AES67 + DSP',
    control: ['GPIO'], formFactor: 'HALF_RACK', rackUnits: 1, formLabel: '1RU Half-Rack',
    power: ['INTERNAL_AC'], powerLabel: 'Internal 100-240V AC',
    specialties: { ampChannels: 1, ampWattage: 800, ampTopology: 'Low-Z' },
    summary: 'Compact 1RU half-rack 800W mono subwoofer Dante/AES67 network amplifier with integrated crossover, limiting, and parametric EQ DSP.'
  },
  {
    id: 'ext-57', manufacturer: 'Extron', model: 'NetPA 204 POE', category: 'Amplifiers',
    hdmiIn: 0, hdmiOut: 0, resolutionTier: '1080P60', resolutionLabel: 'PoE+ 4x 20W Dante Network Power Amplifier',
    transports: [], usbKvm: [], audioProtocols: ['Dante', 'AES67'],
    physicalAudio: ['LOW_Z'],
    audioSummary: '4x 20W @ 4Ω/8Ω (80W Total) + 4x4 Dante/AES67 + Onboard DSP',
    control: [], formFactor: 'SURFACE', rackUnits: 0, formLabel: 'Plenum-Rated Surface / Rack Shelf',
    power: ['POE'], powerLabel: 'PoE+ (802.3at)',
    specialties: { ampChannels: 4, ampWattage: 80, ampTopology: 'Low-Z' },
    summary: 'Plenum-rated PoE+ powered 4-channel 80W Dante/AES67 network amplifier with onboard DSP for distributed ceiling/zone loudspeakers.'
  },
  {
    id: 'ext-58', manufacturer: 'Extron', model: 'NetPA 1001-70V AT', category: 'Amplifiers',
    hdmiIn: 0, hdmiOut: 0, resolutionTier: '1080P60', resolutionLabel: '1x 100W 70V Dante Network Power Amplifier',
    transports: [], usbKvm: [], audioProtocols: ['Dante', 'AES67'],
    physicalAudio: ['HIGH_Z_70V'],
    audioSummary: '1x 100W @ 70V Direct-Drive + Dante/AES67 + Line Out Loop-Through',
    control: [], formFactor: 'HALF_RACK', rackUnits: 1, formLabel: '1RU Half-Rack',
    power: ['INTERNAL_AC'], powerLabel: 'Internal 100-240V AC (Convection-Cooled)',
    specialties: { ampChannels: 1, ampWattage: 100, ampTopology: '70V/100V & Low-Z' },
    summary: 'Fanless 1RU half-rack 100W 70V Dante/AES67 network power amplifier for single-zone distributed paging and background music.'
  },
  {
    id: 'ext-59', manufacturer: 'Extron', model: 'XPA U 2002 SB', category: 'Amplifiers',
    hdmiIn: 0, hdmiOut: 0, resolutionTier: '1080P60', resolutionLabel: '2x 200W 70V/100V & Low-Z Power Amplifier',
    transports: [], usbKvm: [], audioProtocols: [],
    physicalAudio: ['HIGH_Z_70V', 'LOW_Z'],
    audioSummary: '2x 200W @ 4Ω/8Ω/70V/100V (400W Total, Convection-Cooled)',
    control: ['GPIO'], formFactor: 'HALF_RACK', rackUnits: 1, formLabel: '1RU Half-Rack',
    power: ['INTERNAL_AC'], powerLabel: 'Internal 100-240V AC',
    specialties: { ampChannels: 2, ampWattage: 400, ampTopology: '70V/100V & Low-Z' },
    summary: 'Convection-cooled 1RU half-rack 2-channel 400W amplifier selectable per channel for 8Ω, 4Ω, 70V, or 100V speaker systems.'
  },
  {
    id: 'ext-60', manufacturer: 'Extron', model: 'XPA U 2004 FX', category: 'Amplifiers',
    hdmiIn: 0, hdmiOut: 0, resolutionTier: '1080P60', resolutionLabel: '4x 200W FlexPower Commercial Amplifier',
    transports: [], usbKvm: [], audioProtocols: [],
    physicalAudio: ['ANALOG_4PLUS', 'HIGH_Z_70V', 'LOW_Z'],
    audioSummary: '4x 200W (800W FlexPower) @ 4Ω/8Ω/70V/100V',
    control: ['GPIO'], formFactor: '1RU', rackUnits: 1, formLabel: '1RU Full Rack',
    power: ['INTERNAL_AC'], powerLabel: 'Internal 100-240V AC',
    specialties: { ampChannels: 4, ampWattage: 800, ampTopology: '70V/100V & Low-Z' },
    summary: '1RU 4-channel 800W commercial power amplifier featuring FlexPower asymmetric channel power allocation across Low-Z and 70V/100V.'
  },
  {
    id: 'ext-61', manufacturer: 'Extron', model: 'XPA U 2008 FX', category: 'Amplifiers',
    hdmiIn: 0, hdmiOut: 0, resolutionTier: '1080P60', resolutionLabel: '8x 200W FlexPower Multi-Channel Amplifier',
    transports: [], usbKvm: [], audioProtocols: [],
    physicalAudio: ['ANALOG_8PLUS', 'HIGH_Z_70V', 'LOW_Z'],
    audioSummary: '8x 200W (1600W FlexPower) @ 4Ω/8Ω/70V/100V',
    control: ['GPIO'], formFactor: '1RU', rackUnits: 1, formLabel: '1RU Full Rack',
    power: ['INTERNAL_AC'], powerLabel: 'Internal 100-240V AC',
    specialties: { ampChannels: 8, ampWattage: 1600, ampTopology: '70V/100V & Low-Z' },
    summary: 'High-density 1RU 8-channel 1600W commercial amplifier with FlexPower asymmetric load sharing across 8 Low-Z or 70V/100V speaker zones.'
  },
  {
    id: 'ext-62', manufacturer: 'Extron', model: 'XPA U 3502', category: 'Amplifiers',
    hdmiIn: 0, hdmiOut: 0, resolutionTier: '1080P60', resolutionLabel: '2x 350W Low-Z Commercial Power Amplifier',
    transports: [], usbKvm: [], audioProtocols: [],
    physicalAudio: ['LOW_Z'],
    audioSummary: '2x 350W @ 4Ω/8Ω (700W Total, Bridgeable to 700W @ 8Ω)',
    control: ['GPIO'], formFactor: 'HALF_RACK', rackUnits: 1, formLabel: '1RU Half-Rack',
    power: ['INTERNAL_AC'], powerLabel: 'Internal 100-240V AC',
    specialties: { ampChannels: 2, ampWattage: 700, ampTopology: 'Low-Z' },
    summary: 'Compact 1RU half-rack 2-channel 700W Low-Z commercial power amplifier engineered for high-output program and speech reinforcement.'
  },
  {
    id: 'ext-63', manufacturer: 'Extron', model: 'XPA U 358', category: 'Amplifiers',
    hdmiIn: 0, hdmiOut: 0, resolutionTier: '1080P60', resolutionLabel: '8x 35W Fanless Multi-Channel Power Amplifier',
    transports: [], usbKvm: [], audioProtocols: [],
    physicalAudio: ['ANALOG_8PLUS', 'LOW_Z'],
    audioSummary: '8x 35W @ 4Ω/8Ω (280W Total, Convection-Cooled)',
    control: ['GPIO'], formFactor: '1RU', rackUnits: 1, formLabel: '1RU Full Rack',
    power: ['INTERNAL_AC'], powerLabel: 'Internal 100-240V AC',
    specialties: { ampChannels: 8, ampWattage: 280, ampTopology: 'Low-Z' },
    summary: 'Convection-cooled 1RU 8-channel 280W Low-Z commercial amplifier ideal for multi-zone background audio and divisible meeting rooms.'
  },
  {
    id: 'ext-64', manufacturer: 'Extron', model: 'XPA U 4004 FX', category: 'Amplifiers',
    hdmiIn: 0, hdmiOut: 0, resolutionTier: '1080P60', resolutionLabel: '4x 400W FlexPower High-Output Amplifier',
    transports: [], usbKvm: [], audioProtocols: [],
    physicalAudio: ['ANALOG_4PLUS', 'HIGH_Z_70V', 'LOW_Z'],
    audioSummary: '4x 400W (1600W FlexPower) @ 4Ω/8Ω/70V/100V',
    control: ['GPIO'], formFactor: '1RU', rackUnits: 1, formLabel: '1RU Full Rack',
    power: ['INTERNAL_AC'], powerLabel: 'Internal 100-240V AC',
    specialties: { ampChannels: 4, ampWattage: 1600, ampTopology: '70V/100V & Low-Z' },
    summary: 'High-output 1RU 4-channel 1600W commercial amplifier with FlexPower dynamic power allocation for large auditoriums and worship spaces.'
  },
  {
    id: 'ext-65', manufacturer: 'Extron', model: 'XPA U 758', category: 'Amplifiers',
    hdmiIn: 0, hdmiOut: 0, resolutionTier: '1080P60', resolutionLabel: '8x 75W Multi-Zone Low-Z Power Amplifier',
    transports: [], usbKvm: [], audioProtocols: [],
    physicalAudio: ['ANALOG_8PLUS', 'LOW_Z'],
    audioSummary: '8x 75W @ 4Ω/8Ω (600W Total, Convection-Cooled)',
    control: ['GPIO'], formFactor: '1RU', rackUnits: 1, formLabel: '1RU Full Rack',
    power: ['INTERNAL_AC'], powerLabel: 'Internal 100-240V AC',
    specialties: { ampChannels: 8, ampWattage: 600, ampTopology: 'Low-Z' },
    summary: 'Fanless 1RU 8-channel 600W Low-Z commercial power amplifier engineered for multi-room corporate and higher-ed AV systems.'
  },
  {
    id: 'ext-66', manufacturer: 'Extron', model: 'MPA 601', category: 'Amplifiers',
    hdmiIn: 0, hdmiOut: 0, resolutionTier: '1080P60', resolutionLabel: '60W Mono 70V/100V Mini Power Amplifier',
    transports: [], usbKvm: [], audioProtocols: [],
    physicalAudio: ['HIGH_Z_70V'],
    audioSummary: '1x 60W @ 70V/100V Direct-Drive + 2x Stereo Line Inputs',
    control: [], formFactor: 'SURFACE', rackUnits: 0, formLabel: 'Plenum-Rated 1/4 Rack / Surface',
    power: ['INTERNAL_AC'], powerLabel: 'External 12V DC PSU (UL 2043 Plenum)',
    specialties: { ampChannels: 1, ampWattage: 60, ampTopology: '70V/100V & Low-Z' },
    summary: 'UL 2043 plenum-rated 60W mono 70V/100V mini power amplifier with dual stereo inputs for classrooms and paging zones.'
  },
  {
    id: 'ext-67', manufacturer: 'Extron', model: 'MIX 301', category: 'DSPs',
    hdmiIn: 0, hdmiOut: 0, resolutionTier: '1080P60', resolutionLabel: 'Compact 3-Input Mic/Line Audio Mixer',
    transports: [], usbKvm: [], audioProtocols: [],
    physicalAudio: ['PHANTOM', 'ANALOG_4PLUS'],
    audioSummary: '3x Mic/Line Inputs (48V Phantom) + Auto-Ducking to Balanced Line Out',
    control: [], formFactor: 'SURFACE', rackUnits: 0, formLabel: 'Plenum-Rated 1/8 Rack / Surface',
    power: ['INTERNAL_AC'], powerLabel: 'External 12V DC PSU (UL 2043 Plenum)',
    specialties: { aecChannels: 0, danteChannels: 0 },
    summary: 'Compact UL 2043 plenum-rated 3-input mic/line mixer with 48V phantom power and automatic program ducking.'
  },
  {
    id: 'ext-68', manufacturer: 'Extron', model: 'SSP 200', category: 'DSPs',
    hdmiIn: 0, hdmiOut: 0, resolutionTier: '1080P60', resolutionLabel: 'Surround Sound Processor (Dolby / DTS)',
    transports: [], usbKvm: [], audioProtocols: [],
    physicalAudio: ['ANALOG_8PLUS'],
    audioSummary: 'Decodes Dolby Atmos / TrueHD / DTS-HD Master Audio to 10x Balanced Line Out',
    control: ['RS232'], formFactor: '1RU', rackUnits: 1, formLabel: '1RU Full Rack',
    power: ['INTERNAL_AC'], powerLabel: 'Internal 100-240V AC',
    specialties: { aecChannels: 0, danteChannels: 0 },
    summary: '1RU commercial surround sound processor decoding Dolby and DTS cinema formats into 10 balanced analog outputs for screening rooms and auditoriums.'
  },
  {
    id: 'ext-69', manufacturer: 'Extron', model: 'TLP Pro 525M', category: 'Control Processors',
    hdmiIn: 0, hdmiOut: 0, resolutionTier: '1080P60', resolutionLabel: '5" Wall-Mount TouchLink Pro Touchpanel',
    transports: [], usbKvm: [], audioProtocols: [],
    physicalAudio: [], audioSummary: 'Integrated Speaker for Audible Touch Feedback',
    control: ['CONTROL_SUBNET'], formFactor: 'SURFACE', rackUnits: 0, formLabel: 'Wall / Lectern Flush Touchpanel (800x480)',
    power: ['POE'], powerLabel: 'PoE (802.3af)',
    specialties: { serialPorts: 0, relayPorts: 0, controlSubnet: false },
    summary: '5-inch capacitive glass wall-mount TouchLink Pro touchpanel with quad-core processor, PoE power, and native IP Link Pro control integration.'
  },
  {
    id: 'ext-70', manufacturer: 'Extron', model: 'TLP Pro 725M', category: 'Control Processors',
    hdmiIn: 0, hdmiOut: 0, resolutionTier: '1080P60', resolutionLabel: '7" Wall-Mount TouchLink Pro Touchpanel',
    transports: [], usbKvm: [], audioProtocols: [],
    physicalAudio: [], audioSummary: 'Integrated Speaker for Audible Feedback & Audio Alerts',
    control: ['CONTROL_SUBNET'], formFactor: 'SURFACE', rackUnits: 0, formLabel: 'Wall / Lectern Flush Touchpanel (1024x600)',
    power: ['POE'], powerLabel: 'PoE (802.3af)',
    specialties: { serialPorts: 0, relayPorts: 0, controlSubnet: false },
    summary: '7-inch capacitive wall-mount TouchLink Pro touchpanel featuring edge-to-edge glass, light sensor, and single-cable PoE power/communication.'
  },
  {
    id: 'ext-71', manufacturer: 'Extron', model: 'TLP Pro 725T', category: 'Control Processors',
    hdmiIn: 0, hdmiOut: 0, resolutionTier: '1080P60', resolutionLabel: '7" Tabletop TouchLink Pro Touchpanel',
    transports: [], usbKvm: [], audioProtocols: [],
    physicalAudio: [], audioSummary: 'Integrated Speaker for Audible Feedback',
    control: ['CONTROL_SUBNET'], formFactor: 'SURFACE', rackUnits: 0, formLabel: 'Tabletop Touchpanel (1024x600)',
    power: ['POE'], powerLabel: 'PoE (802.3af)',
    specialties: { serialPorts: 0, relayPorts: 0, controlSubnet: false },
    summary: '7-inch tabletop TouchLink Pro touchpanel with capacitive edge-to-edge glass, ambient light sensor, and single-cable PoE operation.'
  },
  {
    id: 'ext-72', manufacturer: 'Extron', model: 'TLP Pro 1025M', category: 'Control Processors',
    hdmiIn: 0, hdmiOut: 0, resolutionTier: '1080P60', resolutionLabel: '10" Wall-Mount TouchLink Pro Touchpanel',
    transports: [], usbKvm: [], audioProtocols: [],
    physicalAudio: [], audioSummary: 'Integrated Stereo Speakers for Feedback & Alerts',
    control: ['CONTROL_SUBNET'], formFactor: 'SURFACE', rackUnits: 0, formLabel: 'Wall / Lectern Flush Touchpanel (1280x800)',
    power: ['POE'], powerLabel: 'PoE (802.3af)',
    specialties: { serialPorts: 0, relayPorts: 0, controlSubnet: false },
    summary: '10-inch capacitive wall-mount TouchLink Pro touchpanel with 1280x800 resolution, edge-to-edge glass, and PoE connectivity.'
  },
  {
    id: 'ext-73', manufacturer: 'Extron', model: 'TLP Pro 1025T', category: 'Control Processors',
    hdmiIn: 0, hdmiOut: 0, resolutionTier: '1080P60', resolutionLabel: '10" Tabletop TouchLink Pro Touchpanel',
    transports: [], usbKvm: [], audioProtocols: [],
    physicalAudio: [], audioSummary: 'Integrated Stereo Speakers for Feedback & Alerts',
    control: ['CONTROL_SUBNET'], formFactor: 'SURFACE', rackUnits: 0, formLabel: 'Tabletop Touchpanel (1280x800)',
    power: ['POE'], powerLabel: 'PoE (802.3af)',
    specialties: { serialPorts: 0, relayPorts: 0, controlSubnet: false },
    summary: '10-inch tabletop TouchLink Pro touchpanel with 1280x800 capacitive display, edge-to-edge glass, and PoE operation.'
  },
  {
    id: 'ext-74', manufacturer: 'Extron', model: 'TLP Pro 1230WTG', category: 'Control Processors',
    hdmiIn: 1, hdmiOut: 0, resolutionTier: '1080P60', resolutionLabel: '12" Ultrawide Tabletop Touchpanel w/ HDMI Preview',
    transports: ['HDMI'], usbKvm: [], audioProtocols: [],
    physicalAudio: [], audioSummary: 'HDMI Preview Audio + Integrated Stereo Speakers',
    control: ['CONTROL_SUBNET'], formFactor: 'SURFACE', rackUnits: 0, formLabel: '12" Ultrawide Tabletop (1920x720)',
    power: ['POE'], powerLabel: 'PoE+ (802.3at)',
    specialties: { serialPorts: 0, relayPorts: 0, controlSubnet: false },
    summary: '12-inch ultrawide (1920x720) tabletop TouchLink Pro touchpanel featuring an HDMI video preview input for live confidence monitoring.'
  },
  {
    id: 'ext-75', manufacturer: 'Extron', model: 'TLP Pro 1230M', category: 'Control Processors',
    hdmiIn: 1, hdmiOut: 0, resolutionTier: '1080P60', resolutionLabel: '12" Ultrawide Wall-Mount Touchpanel w/ HDMI Preview',
    transports: ['HDMI'], usbKvm: [], audioProtocols: [],
    physicalAudio: [], audioSummary: 'HDMI Preview Audio + Integrated Stereo Speakers',
    control: ['CONTROL_SUBNET'], formFactor: 'SURFACE', rackUnits: 0, formLabel: '12" Ultrawide Wall-Mount (1920x720)',
    power: ['POE'], powerLabel: 'PoE+ (802.3at)',
    specialties: { serialPorts: 0, relayPorts: 0, controlSubnet: false },
    summary: '12-inch ultrawide (1920x720) wall-mount TouchLink Pro touchpanel with HDCP-compliant HDMI video preview input and PoE+ power.'
  },
  {
    id: 'ext-76', manufacturer: 'Extron', model: 'TLP Pro 1525TG', category: 'Control Processors',
    hdmiIn: 1, hdmiOut: 0, resolutionTier: '1080P60', resolutionLabel: '15" Full HD Tabletop Touchpanel w/ HDMI Preview',
    transports: ['HDMI'], usbKvm: [], audioProtocols: [],
    physicalAudio: [], audioSummary: 'HDMI Preview Audio + Integrated Stereo Speakers',
    control: ['CONTROL_SUBNET'], formFactor: 'SURFACE', rackUnits: 0, formLabel: '15" Tabletop Touchpanel (1920x1080)',
    power: ['POE'], powerLabel: 'PoE+ (802.3at)',
    specialties: { serialPorts: 0, relayPorts: 0, controlSubnet: false },
    summary: '15-inch 1080p Full HD tabletop TouchLink Pro touchpanel with HDMI video preview input and single-cable PoE+ connectivity.'
  },
  {
    id: 'ext-77', manufacturer: 'Extron', model: 'TLP Pro 1525M', category: 'Control Processors',
    hdmiIn: 1, hdmiOut: 0, resolutionTier: '1080P60', resolutionLabel: '15" Full HD Wall-Mount Touchpanel w/ HDMI Preview',
    transports: ['HDMI'], usbKvm: [], audioProtocols: [],
    physicalAudio: [], audioSummary: 'HDMI Preview Audio + Integrated Stereo Speakers',
    control: ['CONTROL_SUBNET'], formFactor: 'SURFACE', rackUnits: 0, formLabel: '15" Wall-Mount Touchpanel (1920x1080)',
    power: ['POE'], powerLabel: 'PoE+ (802.3at)',
    specialties: { serialPorts: 0, relayPorts: 0, controlSubnet: false },
    summary: '15-inch 1080p Full HD wall-mount TouchLink Pro touchpanel with HDMI confidence preview input, edge-to-edge glass, and PoE+.'
  },
  {
    id: 'ext-78', manufacturer: 'Extron', model: 'TLP Pro 1725TG', category: 'Control Processors',
    hdmiIn: 1, hdmiOut: 0, resolutionTier: '1080P60', resolutionLabel: '17" Full HD Tabletop Touchpanel w/ HDMI Preview',
    transports: ['HDMI'], usbKvm: [], audioProtocols: [],
    physicalAudio: [], audioSummary: 'HDMI Preview Audio + Integrated Stereo Speakers',
    control: ['CONTROL_SUBNET'], formFactor: 'SURFACE', rackUnits: 0, formLabel: '17" Tabletop Touchpanel (1920x1080)',
    power: ['POE'], powerLabel: 'PoE+ (802.3at)',
    specialties: { serialPorts: 0, relayPorts: 0, controlSubnet: false },
    summary: 'Flagship 17-inch 1080p Full HD tabletop TouchLink Pro touchpanel with HDCP-compliant HDMI video preview for command centers and auditoriums.'
  },
  {
    id: 'ext-79', manufacturer: 'Extron', model: 'TLP Pro 1725M', category: 'Control Processors',
    hdmiIn: 1, hdmiOut: 0, resolutionTier: '1080P60', resolutionLabel: '17" Full HD Wall-Mount Touchpanel w/ HDMI Preview',
    transports: ['HDMI'], usbKvm: [], audioProtocols: [],
    physicalAudio: [], audioSummary: 'HDMI Preview Audio + Integrated Stereo Speakers',
    control: ['CONTROL_SUBNET'], formFactor: 'SURFACE', rackUnits: 0, formLabel: '17" Wall-Mount Touchpanel (1920x1080)',
    power: ['POE'], powerLabel: 'PoE+ (802.3at)',
    specialties: { serialPorts: 0, relayPorts: 0, controlSubnet: false },
    summary: '17-inch 1080p Full HD wall-mount TouchLink Pro touchpanel with HDMI video preview input, edge-to-edge glass, and PoE+.'
  },
  {
    id: 'ext-80', manufacturer: 'Extron', model: 'TLP Pro 300M', category: 'Control Processors',
    hdmiIn: 0, hdmiOut: 0, resolutionTier: '1080P60', resolutionLabel: '3.5" Portrait Wall-Mount TouchLink Pro Touchpanel',
    transports: [], usbKvm: [], audioProtocols: [],
    physicalAudio: [], audioSummary: 'Integrated Speaker for Audible Feedback',
    control: ['CONTROL_SUBNET'], formFactor: 'SURFACE', rackUnits: 0, formLabel: '2-Gang Wall-Mount Touchpanel (320x480)',
    power: ['POE'], powerLabel: 'PoE (802.3af)',
    specialties: { serialPorts: 0, relayPorts: 0, controlSubnet: false },
    summary: 'Compact 3.5-inch portrait TouchLink Pro touchpanel that fits into a standard 2-gang electrical junction box with PoE power.'
  },
  {
    id: 'ext-81', manufacturer: 'Extron', model: 'TLP Pro 320M', category: 'Control Processors',
    hdmiIn: 0, hdmiOut: 0, resolutionTier: '1080P60', resolutionLabel: '3.5" Portrait Wall / Mullion TouchLink Pro Touchpanel',
    transports: [], usbKvm: [], audioProtocols: [],
    physicalAudio: [], audioSummary: 'Integrated Speaker for Audible Feedback',
    control: ['CONTROL_SUBNET'], formFactor: 'SURFACE', rackUnits: 0, formLabel: 'Slim Wall / Glass Mullion Touchpanel (320x480)',
    power: ['POE'], powerLabel: 'PoE (802.3af)',
    specialties: { serialPorts: 0, relayPorts: 0, controlSubnet: false },
    summary: 'Slim-bezel 3.5-inch portrait TouchLink Pro touchpanel engineered for glass walls, mullions, and room scheduling or AV control.'
  },
  {
    id: 'ext-82', manufacturer: 'Extron', model: 'TLC Pro 521M', category: 'Control Processors',
    hdmiIn: 0, hdmiOut: 0, resolutionTier: '1080P60', resolutionLabel: '5" Cable Cubby TouchLink Pro Touchpanel',
    transports: [], usbKvm: [], audioProtocols: [],
    physicalAudio: [], audioSummary: 'Integrated Speaker for Audible Feedback',
    control: ['CONTROL_SUBNET'], formFactor: 'SURFACE', rackUnits: 0, formLabel: 'Cable Cubby 1200 / 1400 Integrated Touchpanel',
    power: ['POE'], powerLabel: 'PoE (802.3af)',
    specialties: { serialPorts: 0, relayPorts: 0, controlSubnet: false },
    summary: '5-inch capacitive TouchLink Pro touchpanel designed to integrate flush inside Extron Cable Cubby 1200 and 1400 tabletop enclosures.'
  },
  {
    id: 'ext-83', manufacturer: 'Extron', model: 'TLC Pro 721M', category: 'Control Processors',
    hdmiIn: 0, hdmiOut: 0, resolutionTier: '1080P60', resolutionLabel: '7" Cable Cubby TouchLink Pro Touchpanel',
    transports: [], usbKvm: [], audioProtocols: [],
    physicalAudio: [], audioSummary: 'Integrated Speaker for Audible Feedback',
    control: ['CONTROL_SUBNET'], formFactor: 'SURFACE', rackUnits: 0, formLabel: 'Cable Cubby 1400 Integrated Touchpanel (1024x600)',
    power: ['POE'], powerLabel: 'PoE (802.3af)',
    specialties: { serialPorts: 0, relayPorts: 0, controlSubnet: false },
    summary: '7-inch capacitive TouchLink Pro touchpanel engineered for flush mounting inside Extron Cable Cubby 1400 conference table enclosures.'
  },
  {
    id: 'ext-84', manufacturer: 'Extron', model: 'TLC Pro 1021M', category: 'Control Processors',
    hdmiIn: 0, hdmiOut: 0, resolutionTier: '1080P60', resolutionLabel: '10" Cable Cubby TouchLink Pro Touchpanel',
    transports: [], usbKvm: [], audioProtocols: [],
    physicalAudio: [], audioSummary: 'Integrated Stereo Speakers for Feedback',
    control: ['CONTROL_SUBNET'], formFactor: 'SURFACE', rackUnits: 0, formLabel: 'Cable Cubby 1400 Integrated Touchpanel (1280x800)',
    power: ['POE'], powerLabel: 'PoE (802.3af)',
    specialties: { serialPorts: 0, relayPorts: 0, controlSubnet: false },
    summary: '10-inch capacitive TouchLink Pro touchpanel designed to mount cleanly inside Extron Cable Cubby 1400 tabletop enclosures.'
  },
  {
    id: 'ext-85', manufacturer: 'Extron', model: 'NBP 50', category: 'Control Processors',
    hdmiIn: 0, hdmiOut: 0, resolutionTier: '1080P60', resolutionLabel: '3-Button PoE Network Button Panel (Decorator)',
    transports: [], usbKvm: [], audioProtocols: [],
    physicalAudio: [], audioSummary: 'No Audio I/O (Ethernet PoE Control Panel)',
    control: ['CONTROL_SUBNET'], formFactor: 'SURFACE', rackUnits: 0, formLabel: '1-Gang Decorator Wallplate (3 Backlit Buttons)',
    power: ['POE'], powerLabel: 'PoE (802.3af)',
    specialties: { serialPorts: 0, relayPorts: 0, controlSubnet: false },
    summary: '3-button PoE Network Button Panel in a 1-gang decorator form factor that connects over standard Ethernet to IP Link Pro control processors.'
  },
  {
    id: 'ext-86', manufacturer: 'Extron', model: 'NBP 100', category: 'Control Processors',
    hdmiIn: 0, hdmiOut: 0, resolutionTier: '1080P60', resolutionLabel: '6-Button PoE Network Button Panel',
    transports: [], usbKvm: [], audioProtocols: [],
    physicalAudio: [], audioSummary: 'No Audio I/O (Ethernet PoE Control Panel)',
    control: ['CONTROL_SUBNET'], formFactor: 'SURFACE', rackUnits: 0, formLabel: '1-Gang Wallplate (6 Customizable Buttons)',
    power: ['POE'], powerLabel: 'PoE (802.3af)',
    specialties: { serialPorts: 0, relayPorts: 0, controlSubnet: false },
    summary: '6-button PoE Network Button Panel with customizable backlit soft-touch buttons for AV system power, input selection, and volume control.'
  },
  {
    id: 'ext-87', manufacturer: 'Extron', model: 'NBP 102', category: 'Control Processors',
    hdmiIn: 0, hdmiOut: 0, resolutionTier: '1080P60', resolutionLabel: '4-Button + Rotary Volume PoE Network Button Panel',
    transports: [], usbKvm: [], audioProtocols: [],
    physicalAudio: [], audioSummary: 'No Audio I/O (Rotary Volume Knob w/ LED Level Ring)',
    control: ['CONTROL_SUBNET'], formFactor: 'SURFACE', rackUnits: 0, formLabel: '1-Gang Wallplate (4 Buttons + Rotary Knob)',
    power: ['POE'], powerLabel: 'PoE (802.3af)',
    specialties: { serialPorts: 0, relayPorts: 0, controlSubnet: false },
    summary: '1-gang PoE Network Button Panel combining 4 backlit customizable buttons and a smooth rotary volume control knob with LED level indicators.'
  },
  {
    id: 'ext-88', manufacturer: 'Extron', model: 'NBP 105', category: 'Control Processors',
    hdmiIn: 0, hdmiOut: 0, resolutionTier: '1080P60', resolutionLabel: '8-Button PoE Network Button Panel (1-Gang)',
    transports: [], usbKvm: [], audioProtocols: [],
    physicalAudio: [], audioSummary: 'No Audio I/O (Ethernet PoE Control Panel)',
    control: ['CONTROL_SUBNET'], formFactor: 'SURFACE', rackUnits: 0, formLabel: '1-Gang Wallplate (8 Customizable Buttons)',
    power: ['POE'], powerLabel: 'PoE (802.3af)',
    specialties: { serialPorts: 0, relayPorts: 0, controlSubnet: false },
    summary: '8-button 1-gang PoE Network Button Panel offering customizable backlit buttons and direct Ethernet communication with Extron control processors.'
  },
  {
    id: 'ext-89', manufacturer: 'Extron', model: 'NBP 106', category: 'Control Processors',
    hdmiIn: 0, hdmiOut: 0, resolutionTier: '1080P60', resolutionLabel: '6-Button + Rotary Volume PoE Network Panel (2-Gang)',
    transports: [], usbKvm: [], audioProtocols: [],
    physicalAudio: [], audioSummary: 'No Audio I/O (Rotary Volume Knob w/ LED Level Ring)',
    control: ['CONTROL_SUBNET'], formFactor: 'SURFACE', rackUnits: 0, formLabel: '2-Gang Wallplate (6 Buttons + Rotary Knob)',
    power: ['POE'], powerLabel: 'PoE (802.3af)',
    specialties: { serialPorts: 0, relayPorts: 0, controlSubnet: false },
    summary: '2-gang PoE Network Button Panel featuring 6 customizable backlit buttons and a tactile rotary volume encoder with LED level display.'
  },
  {
    id: 'ext-90', manufacturer: 'Extron', model: 'NBP 108', category: 'Control Processors',
    hdmiIn: 0, hdmiOut: 0, resolutionTier: '1080P60', resolutionLabel: '8-Button PoE Network Button Panel (2-Gang)',
    transports: [], usbKvm: [], audioProtocols: [],
    physicalAudio: [], audioSummary: 'No Audio I/O (Ethernet PoE Control Panel)',
    control: ['CONTROL_SUBNET'], formFactor: 'SURFACE', rackUnits: 0, formLabel: '2-Gang Wallplate (8 Customizable Buttons)',
    power: ['POE'], powerLabel: 'PoE (802.3af)',
    specialties: { serialPorts: 0, relayPorts: 0, controlSubnet: false },
    summary: '2-gang PoE Network Button Panel with 8 backlit customizable soft-touch buttons for multi-source classroom and conference room control.'
  },
  {
    id: 'ext-91', manufacturer: 'Extron', model: 'NBP 110', category: 'Control Processors',
    hdmiIn: 0, hdmiOut: 0, resolutionTier: '1080P60', resolutionLabel: '10-Button PoE Network Button Panel (2-Gang)',
    transports: [], usbKvm: [], audioProtocols: [],
    physicalAudio: [], audioSummary: 'No Audio I/O (Ethernet PoE Control Panel)',
    control: ['CONTROL_SUBNET'], formFactor: 'SURFACE', rackUnits: 0, formLabel: '2-Gang Wallplate (10 Customizable Buttons)',
    power: ['POE'], powerLabel: 'PoE (802.3af)',
    specialties: { serialPorts: 0, relayPorts: 0, controlSubnet: false },
    summary: 'High-density 10-button 2-gang PoE Network Button Panel providing tactile backlit AV control over standard Ethernet.'
  },
  {
    id: 'ext-92', manufacturer: 'Extron', model: 'NBP 1200C', category: 'Control Processors',
    hdmiIn: 0, hdmiOut: 0, resolutionTier: '1080P60', resolutionLabel: '10-Button Cable Cubby PoE Network Button Panel',
    transports: [], usbKvm: [], audioProtocols: [],
    physicalAudio: [], audioSummary: 'No Audio I/O (Cable Cubby 1200/1400 Integrated)',
    control: ['CONTROL_SUBNET'], formFactor: 'SURFACE', rackUnits: 0, formLabel: 'Cable Cubby 1200/1400 Module (10 Buttons)',
    power: ['POE'], powerLabel: 'PoE (802.3af)',
    specialties: { serialPorts: 0, relayPorts: 0, controlSubnet: false },
    summary: '10-button PoE Network Button Panel engineered to mount flush inside Extron Cable Cubby 1200 and 1400 tabletop connectivity enclosures.'
  },
  {
    id: 'ext-93', manufacturer: 'Extron', model: 'NBP 2200C', category: 'Control Processors',
    hdmiIn: 0, hdmiOut: 0, resolutionTier: '1080P60', resolutionLabel: '8-Button + Volume Cable Cubby PoE Network Panel',
    transports: [], usbKvm: [], audioProtocols: [],
    physicalAudio: [], audioSummary: 'No Audio I/O (Rotary Volume Knob w/ LED Level Ring)',
    control: ['CONTROL_SUBNET'], formFactor: 'SURFACE', rackUnits: 0, formLabel: 'Cable Cubby 1200/1400 Module (8 Buttons + Knob)',
    power: ['POE'], powerLabel: 'PoE (802.3af)',
    specialties: { serialPorts: 0, relayPorts: 0, controlSubnet: false },
    summary: 'Cable Cubby-integrated PoE Network Button Panel featuring 8 backlit customizable buttons and a rotary volume knob with LED level indicators.'
  },
  {
    id: 'ext-94', manufacturer: 'Extron', model: 'NBP Q100', category: 'Control Processors',
    hdmiIn: 0, hdmiOut: 0, resolutionTier: '1080P60', resolutionLabel: '6-Button PoE Network Panel w/ Built-In Control Processor',
    transports: [], usbKvm: [], audioProtocols: [],
    physicalAudio: [], audioSummary: 'No Audio I/O (Standalone IP Link Pro Control Engine)',
    control: ['CONTROL_SUBNET'], formFactor: 'SURFACE', rackUnits: 0, formLabel: '1-Gang Wallplate w/ Integrated Processor',
    power: ['POE'], powerLabel: 'PoE (802.3af)',
    specialties: { serialPorts: 0, relayPorts: 0, controlSubnet: false },
    summary: 'All-in-one 6-button PoE Network Button Panel with an integrated IP Link Pro control processor for controlling Ethernet-enabled AV devices.'
  },
  {
    id: 'ext-95', manufacturer: 'Extron', model: 'NBP Q108', category: 'Control Processors',
    hdmiIn: 0, hdmiOut: 0, resolutionTier: '1080P60', resolutionLabel: '8-Button 2-Gang PoE Network Panel w/ Built-In Processor',
    transports: [], usbKvm: [], audioProtocols: [],
    physicalAudio: [], audioSummary: 'No Audio I/O (Standalone IP Link Pro Control Engine)',
    control: ['CONTROL_SUBNET'], formFactor: 'SURFACE', rackUnits: 0, formLabel: '2-Gang Wallplate w/ Integrated Processor',
    power: ['POE'], powerLabel: 'PoE (802.3af)',
    specialties: { serialPorts: 0, relayPorts: 0, controlSubnet: false },
    summary: '2-gang 8-button PoE Network Button Panel featuring a built-in IP Link Pro control engine for standalone room control over Ethernet.'
  },
  {
    id: 'ext-96', manufacturer: 'Extron', model: 'NBP 100T / 110T', category: 'Control Processors',
    hdmiIn: 0, hdmiOut: 0, resolutionTier: '1080P60', resolutionLabel: '6- or 10-Button Tabletop PoE Network Button Panel',
    transports: [], usbKvm: [], audioProtocols: [],
    physicalAudio: [], audioSummary: 'No Audio I/O (Angled Tabletop Enclosure)',
    control: ['CONTROL_SUBNET'], formFactor: 'SURFACE', rackUnits: 0, formLabel: 'Angled Tabletop PoE Control Panel',
    power: ['POE'], powerLabel: 'PoE (802.3af)',
    specialties: { serialPorts: 0, relayPorts: 0, controlSubnet: false },
    summary: 'Angled tabletop PoE Network Button Panel available in 6-button (NBP 100T) and 10-button (NBP 110T) configurations for lecterns and conference tables.'
  },
  {
    id: 'ext-97', manufacturer: 'Extron', model: 'XTP II CrossPoint 1600', category: 'Matrix Switchers',
    hdmiIn: 16, hdmiOut: 16, resolutionTier: '4K60_444', resolutionLabel: '16x16 50Gbps Modular Digital Matrix Switcher',
    transports: ['HDMI', 'DisplayPort', 'HDBaseT', 'AVoIP_10G'], usbKvm: ['USB_HOST_SWITCH'],
    audioProtocols: ['Dante', 'AES67'], physicalAudio: ['ANALOG_8PLUS'],
    audioSummary: 'Modular Audio De-embedding / Embedding + Optional Dante Audio Card',
    control: ['RS232', 'CEC'], formFactor: '3RU_PLUS', rackUnits: 4, formLabel: '4RU Modular Cardframe (16x16)',
    power: ['INTERNAL_AC', 'REDUNDANT_PSU'], powerLabel: 'Dual Redundant Hot-Swap AC PSU',
    specialties: { seamless: true, multiview: false, hdcp23: true },
    summary: 'Enterprise 4RU 16x16 modular digital matrix switcher with a 50Gbps backplane supporting 4K60 4:4:4 HDMI, DisplayPort, DTP/XTP twisted pair, and fiber.'
  },
  {
    id: 'ext-98', manufacturer: 'Extron', model: 'XTP II CrossPoint 3200', category: 'Matrix Switchers',
    hdmiIn: 32, hdmiOut: 32, resolutionTier: '4K60_444', resolutionLabel: '32x32 50Gbps Modular Digital Matrix Switcher',
    transports: ['HDMI', 'DisplayPort', 'HDBaseT', 'AVoIP_10G'], usbKvm: ['USB_HOST_SWITCH'],
    audioProtocols: ['Dante', 'AES67'], physicalAudio: ['ANALOG_8PLUS'],
    audioSummary: '32x32 Modular Analog & Dante / AES67 Audio Matrix Routing',
    control: ['RS232', 'CEC'], formFactor: '3RU_PLUS', rackUnits: 7, formLabel: '7RU Modular Cardframe (32x32)',
    power: ['INTERNAL_AC', 'REDUNDANT_PSU'], powerLabel: 'Dual Redundant Hot-Swap AC PSU',
    specialties: { seamless: true, multiview: false, hdcp23: true },
    summary: 'High-capacity 7RU 32x32 modular digital matrix switcher engineered for mission-critical command centers, auditoriums, and broadcast facilities.'
  },
  {
    id: 'ext-99', manufacturer: 'Extron', model: 'XTP II CrossPoint 6400', category: 'Matrix Switchers',
    hdmiIn: 64, hdmiOut: 64, resolutionTier: '4K60_444', resolutionLabel: '64x64 50Gbps Enterprise Modular Matrix Switcher',
    transports: ['HDMI', 'DisplayPort', 'HDBaseT', 'AVoIP_10G'], usbKvm: ['USB_HOST_SWITCH'],
    audioProtocols: ['Dante', 'AES67'], physicalAudio: ['ANALOG_8PLUS'],
    audioSummary: '64x64 Enterprise Audio/Video Matrix Routing w/ Dante & Analog Blades',
    control: ['RS232', 'CEC'], formFactor: '3RU_PLUS', rackUnits: 14, formLabel: '14RU Campus Core Modular Cardframe (64x64)',
    power: ['INTERNAL_AC', 'REDUNDANT_PSU'], powerLabel: 'Redundant Hot-Swap AC Power Supplies',
    specialties: { seamless: true, multiview: false, hdcp23: true },
    summary: 'Flagship 14RU 64x64 modular digital matrix switcher with 50Gbps backplane, hot-swappable I/O boards, and redundant power supplies.'
  },
  {
    id: 'ext-100', manufacturer: 'Extron', model: 'DXP 44 HD 4K PLUS', category: 'Matrix Switchers',
    hdmiIn: 4, hdmiOut: 4, resolutionTier: '4K60_444', resolutionLabel: '4x4 4K/60 4:4:4 (18Gbps) HDMI Matrix Switcher',
    transports: ['HDMI'], usbKvm: [], audioProtocols: [],
    physicalAudio: ['ANALOG_4PLUS'], audioSummary: 'De-embedded 4x Stereo Balanced/Unbalanced Analog Audio Outputs',
    control: ['RS232', 'CEC'], formFactor: '1RU', rackUnits: 1, formLabel: '1RU Full Rack',
    power: ['INTERNAL_AC'], powerLabel: 'Internal 100-240V AC',
    specialties: { seamless: false, multiview: false, hdcp23: true },
    summary: '1RU 4x4 18Gbps 4K60 4:4:4 HDMI matrix switcher featuring EDID Minder, Key Minder, SpeedSwitch, and analog audio de-embedding.'
  },
  {
    id: 'ext-101', manufacturer: 'Extron', model: 'DXP 84 HD 4K PLUS', category: 'Matrix Switchers',
    hdmiIn: 8, hdmiOut: 4, resolutionTier: '4K60_444', resolutionLabel: '8x4 4K/60 4:4:4 (18Gbps) HDMI Matrix Switcher',
    transports: ['HDMI'], usbKvm: [], audioProtocols: [],
    physicalAudio: ['ANALOG_4PLUS'], audioSummary: 'De-embedded 4x Stereo Balanced/Unbalanced Analog Audio Outputs',
    control: ['RS232', 'CEC'], formFactor: '1RU', rackUnits: 1, formLabel: '1RU Full Rack',
    power: ['INTERNAL_AC'], powerLabel: 'Internal 100-240V AC',
    specialties: { seamless: false, multiview: false, hdcp23: true },
    summary: '1RU 8x4 18Gbps 4K60 4:4:4 HDMI matrix switcher with independent analog audio de-embedding, EDID Minder, and HDCP 2.3 compliance.'
  },
  {
    id: 'ext-102', manufacturer: 'Extron', model: 'DXP 168 HD 4K PLUS', category: 'Matrix Switchers',
    hdmiIn: 16, hdmiOut: 8, resolutionTier: '4K60_444', resolutionLabel: '16x8 4K/60 4:4:4 (18Gbps) HDMI Matrix Switcher',
    transports: ['HDMI'], usbKvm: [], audioProtocols: [],
    physicalAudio: ['ANALOG_8PLUS'], audioSummary: 'De-embedded 8x Stereo Balanced/Unbalanced Analog Audio Outputs',
    control: ['RS232', 'CEC'], formFactor: '2RU', rackUnits: 2, formLabel: '2RU Full Rack',
    power: ['INTERNAL_AC'], powerLabel: 'Internal 100-240V AC',
    specialties: { seamless: false, multiview: false, hdcp23: true },
    summary: '2RU 16x8 18Gbps 4K60 4:4:4 HDMI matrix switcher with 8 analog audio de-embedding outputs and automatic input cable equalization.'
  },
  {
    id: 'ext-103', manufacturer: 'Extron', model: 'IN1806', category: 'Matrix Switchers',
    hdmiIn: 4, hdmiOut: 2, resolutionTier: '4K60_444', resolutionLabel: '6-Input 4K/60 4:4:4 Scaling Presentation Switcher',
    transports: ['HDMI', 'DisplayPort', 'USB-C', 'HDBaseT'], usbKvm: ['USB_HOST_SWITCH'],
    audioProtocols: [], physicalAudio: ['PHANTOM', 'ANALOG_4PLUS'],
    audioSummary: '2x Mic/Line In (48V Phantom), 6-Ch Audio Mixer, Stereo Line Out',
    control: ['RS232', 'RELAY', 'IR', 'CEC'], formFactor: '1RU', rackUnits: 1, formLabel: '1RU Full Rack',
    power: ['INTERNAL_AC'], powerLabel: 'Internal 100-240V AC',
    specialties: { seamless: true, multiview: false, hdcp23: true },
    summary: '6-input seamless scaling presentation switcher featuring HDMI, DisplayPort, USB-C, and DTP/HDBaseT outputs with integrated audio DSP.'
  },
  {
    id: 'ext-104', manufacturer: 'Extron', model: 'IN1804', category: 'Matrix Switchers',
    hdmiIn: 2, hdmiOut: 1, resolutionTier: '4K60_444', resolutionLabel: '4-Input 4K/60 4:4:4 Seamless Presentation Switcher',
    transports: ['HDMI', 'DisplayPort', 'USB-C', 'HDBaseT'], usbKvm: ['USB_HOST_SWITCH'],
    audioProtocols: [], physicalAudio: ['ANALOG_4PLUS'],
    audioSummary: 'Balanced/Unbalanced Stereo Analog Audio De-embed & Line In',
    control: ['RS232', 'IR', 'CEC'], formFactor: 'HALF_RACK', rackUnits: 1, formLabel: '1RU Half-Rack',
    power: ['INTERNAL_AC'], powerLabel: 'Internal 100-240V AC',
    specialties: { seamless: true, multiview: false, hdcp23: true },
    summary: 'Compact half-rack 4-input 4K60 4:4:4 Vector 4K scaling presentation switcher with 2x HDMI, 1x DisplayPort, 1x USB-C, and mirrored HDMI/DTP outputs.'
  },
  {
    id: 'ext-105', manufacturer: 'Extron', model: 'IN1608 xi', category: 'Matrix Switchers',
    hdmiIn: 4, hdmiOut: 2, resolutionTier: '4K60_420', resolutionLabel: '8-Input HDCP-Compliant Scaling Presentation Switcher',
    transports: ['HDMI', 'HDBaseT'], usbKvm: [],
    audioProtocols: [], physicalAudio: ['PHANTOM', 'ANALOG_8PLUS', 'HIGH_Z_70V', 'LOW_Z'],
    audioSummary: '2x Mic/Line In (48V Phantom), Audio DSP + Optional 100W 70V/100V or 2x50W Amp',
    control: ['RS232', 'RELAY', 'IR', 'GPIO', 'CEC'], formFactor: '1RU', rackUnits: 1, formLabel: '1RU Full Rack',
    power: ['INTERNAL_AC'], powerLabel: 'Internal 100-240V AC',
    specialties: { seamless: true, multiview: false, hdcp23: false },
    summary: '8-input scaling presentation switcher with 4x HDMI, 2x VGA, and 2x DTP inputs, mirrored HDMI/DTP outputs, audio DSP, and optional IPCP Pro controller.'
  },
  {
    id: 'ext-106', manufacturer: 'Extron', model: 'MGP 641 xi', category: 'Matrix Switchers',
    hdmiIn: 4, hdmiOut: 1, resolutionTier: '4K60_444', resolutionLabel: '4-Input 4K/60 4:4:4 Multi-Window / Quad-View Processor',
    transports: ['HDMI', 'HDBaseT'], usbKvm: [],
    audioProtocols: [], physicalAudio: ['ANALOG_4PLUS'],
    audioSummary: 'Selectable Window Audio De-embedding + Balanced Stereo Line Out',
    control: ['RS232', 'CEC'], formFactor: '1RU', rackUnits: 1, formLabel: '1RU Full Rack',
    power: ['INTERNAL_AC'], powerLabel: 'Internal 100-240V AC',
    specialties: { seamless: true, multiview: true, hdcp23: true },
    summary: '4-input 4K60 4:4:4 multi-window video processor displaying up to 4 sources simultaneously with customizable PiP, side-by-side, and quad layouts.'
  },
  {
    id: 'ext-107', manufacturer: 'Extron', model: 'FOX3 Matrix 16x16', category: 'Matrix Switchers',
    hdmiIn: 0, hdmiOut: 0, resolutionTier: '4K60_444', resolutionLabel: '16x16 4K/60 4:4:4 Optical Fiber Matrix Switcher',
    transports: ['AVoIP_10G'], usbKvm: ['USB_HOST_SWITCH'],
    audioProtocols: [], physicalAudio: [],
    audioSummary: 'Routes Uncompressed Digital Audio & Bidirectional RS-232 / USB over Fiber',
    control: ['RS232'], formFactor: '2RU', rackUnits: 2, formLabel: '2RU Optical Fiber Matrix Chassis',
    power: ['INTERNAL_AC', 'REDUNDANT_PSU'], powerLabel: 'Dual Redundant Hot-Swap AC PSU',
    specialties: { seamless: true, multiview: false, hdcp23: true },
    summary: '2RU 16x16 modular optical fiber matrix switcher delivering uncompressed 4K60 4:4:4 video, USB HID, and bidirectional data across multimode or single-mode fiber.'
  },
  {
    id: 'ext-108', manufacturer: 'Extron', model: 'FOX3 T 101', category: 'Matrix Switchers',
    hdmiIn: 1, hdmiOut: 1, resolutionTier: '4K60_444', resolutionLabel: '4K/60 4:4:4 Fiber Optic HDMI & USB Transmitter',
    transports: ['HDMI', 'AVoIP_10G'], usbKvm: ['USB_HOST_SWITCH'],
    audioProtocols: [], physicalAudio: ['ANALOG_4PLUS'],
    audioSummary: 'Stereo Analog Audio Embedding + HDMI Loop-Through',
    control: ['RS232', 'IR'], formFactor: 'HALF_RACK', rackUnits: 1, formLabel: '1RU Half-Rack',
    power: ['INTERNAL_AC'], powerLabel: 'Internal 100-240V AC (SFP+ Fiber)',
    specialties: { seamless: false, multiview: false, hdcp23: true },
    summary: '4K60 4:4:4 optical fiber transmitter extending uncompressed HDMI video, stereo audio, USB 2.0 HID, RS-232, and IR over single-mode or multimode fiber.'
  },
  {
    id: 'ext-109', manufacturer: 'Extron', model: 'FOX3 R 101', category: 'Matrix Switchers',
    hdmiIn: 0, hdmiOut: 1, resolutionTier: '4K60_444', resolutionLabel: '4K/60 4:4:4 Fiber Optic HDMI & USB Receiver',
    transports: ['HDMI', 'AVoIP_10G'], usbKvm: ['USB_HOST_SWITCH'],
    audioProtocols: [], physicalAudio: ['ANALOG_4PLUS'],
    audioSummary: 'Stereo Balanced/Unbalanced Analog Audio De-embedding',
    control: ['RS232', 'IR'], formFactor: 'HALF_RACK', rackUnits: 1, formLabel: '1RU Half-Rack',
    power: ['INTERNAL_AC'], powerLabel: 'Internal 100-240V AC (SFP+ Fiber)',
    specialties: { seamless: false, multiview: false, hdcp23: true },
    summary: '4K60 4:4:4 optical fiber receiver delivering zero-compression HDMI video, analog audio de-embedding, USB HID, and RS-232/IR over fiber.'
  },
  {
    id: 'ext-110', manufacturer: 'Extron', model: 'DTP3 T 203', category: 'Matrix Switchers',
    hdmiIn: 2, hdmiOut: 1, resolutionTier: '4K60_444', resolutionLabel: '3-Input 4K/60 4:4:4 DTP3 Twisted-Pair Transmitter',
    transports: ['HDMI', 'DisplayPort', 'HDBaseT'], usbKvm: [],
    audioProtocols: [], physicalAudio: ['ANALOG_4PLUS'],
    audioSummary: 'Stereo Analog Audio Embedding + Local HDMI Loop-Out',
    control: ['RS232', 'IR', 'CEC'], formFactor: 'HALF_RACK', rackUnits: 1, formLabel: '1RU Half-Rack / Under-Table',
    power: ['POE', 'INTERNAL_AC'], powerLabel: 'Remote DTP3 Power or 12V DC',
    specialties: { seamless: false, multiview: false, hdcp23: true },
    summary: '3-input 4K60 4:4:4 DTP3 transmitter with 2x HDMI + 1x DisplayPort inputs extending uncompressed 18Gbps video up to 330 ft over CAT 6A.'
  },
  {
    id: 'ext-111', manufacturer: 'Extron', model: 'DTP3 R 201', category: 'Matrix Switchers',
    hdmiIn: 0, hdmiOut: 1, resolutionTier: '4K60_444', resolutionLabel: '4K/60 4:4:4 DTP3 Twisted-Pair Receiver',
    transports: ['HDMI', 'HDBaseT'], usbKvm: [],
    audioProtocols: [], physicalAudio: ['ANALOG_4PLUS'],
    audioSummary: 'Stereo Balanced/Unbalanced Analog Audio De-embedder',
    control: ['RS232', 'IR', 'CEC'], formFactor: 'HALF_RACK', rackUnits: 1, formLabel: '1RU Half-Rack / Behind-Display',
    power: ['POE', 'INTERNAL_AC'], powerLabel: 'Remote DTP3 Power or 12V DC',
    specialties: { seamless: false, multiview: false, hdcp23: true },
    summary: '4K60 4:4:4 DTP3 twisted-pair receiver delivering uncompressed 18Gbps HDMI video, analog audio de-embedding, and RS-232/IR up to 330 ft over CAT 6A.'
  },
  {
    id: 'ext-112', manufacturer: 'Extron', model: 'DTP2 T 212', category: 'Matrix Switchers',
    hdmiIn: 2, hdmiOut: 1, resolutionTier: '4K60_444', resolutionLabel: '2x1 4K/60 4:4:4 DTP2 Auto-Switching Transmitter',
    transports: ['HDMI', 'HDBaseT'], usbKvm: [],
    audioProtocols: [], physicalAudio: ['ANALOG_4PLUS'],
    audioSummary: 'Stereo Analog Audio Embedding + Local HDMI Output',
    control: ['RS232', 'IR', 'CEC'], formFactor: 'HALF_RACK', rackUnits: 1, formLabel: '1RU Half-Rack / Under-Table',
    power: ['POE', 'INTERNAL_AC'], powerLabel: 'Remote DTP2 Power or 12V DC',
    specialties: { seamless: false, multiview: false, hdcp23: true },
    summary: '2-input 4K60 4:4:4 DTP2 auto-switching transmitter with dual HDMI inputs, local HDMI output, and bidirectional RS-232/IR over CATx.'
  },
  {
    id: 'ext-113', manufacturer: 'Extron', model: 'DTP2 R 211', category: 'Matrix Switchers',
    hdmiIn: 0, hdmiOut: 1, resolutionTier: '4K60_444', resolutionLabel: '4K/60 4:4:4 DTP2 Scaling Receiver',
    transports: ['HDMI', 'HDBaseT'], usbKvm: [],
    audioProtocols: [], physicalAudio: ['ANALOG_4PLUS'],
    audioSummary: 'Stereo Balanced/Unbalanced Analog Audio De-embedder',
    control: ['RS232', 'IR', 'CEC'], formFactor: 'HALF_RACK', rackUnits: 1, formLabel: '1RU Half-Rack / Behind-Display',
    power: ['POE', 'INTERNAL_AC'], powerLabel: 'Remote DTP2 Power or 12V DC',
    specialties: { seamless: true, multiview: false, hdcp23: true },
    summary: '4K60 4:4:4 DTP2 receiver featuring built-in Vector 4K scaling, analog stereo audio de-embedding, and bidirectional RS-232/IR control.'
  },
  {
    id: 'ext-114', manufacturer: 'Extron', model: 'DSC HD-HD 4K PLUS A', category: 'Matrix Switchers',
    hdmiIn: 1, hdmiOut: 1, resolutionTier: '4K60_444', resolutionLabel: '4K/60 4:4:4 HDMI-to-HDMI Vector 4K Scaler',
    transports: ['HDMI'], usbKvm: [],
    audioProtocols: [], physicalAudio: ['ANALOG_4PLUS'],
    audioSummary: 'Stereo Balanced/Unbalanced Analog Audio Embed & De-embed',
    control: ['RS232', 'CEC'], formFactor: 'HALF_RACK', rackUnits: 1, formLabel: '1RU Half-Rack',
    power: ['INTERNAL_AC'], powerLabel: 'Internal 100-240V AC',
    specialties: { seamless: true, multiview: false, hdcp23: true },
    summary: 'High-performance 4K60 4:4:4 HDMI-to-HDMI scaler featuring Extron Vector 4K scaling engine, frame rate conversion, and analog audio embed/de-embed.'
  },
  {
    id: 'ext-115', manufacturer: 'Extron', model: 'DSC 3G-HD A', category: 'Matrix Switchers',
    hdmiIn: 0, hdmiOut: 1, resolutionTier: '1080P60', resolutionLabel: '3G-SDI to HDMI Scaler w/ Audio De-embedding',
    transports: ['HDMI', 'SDI'], usbKvm: [],
    audioProtocols: [], physicalAudio: ['ANALOG_4PLUS'],
    audioSummary: 'SDI Multi-Channel Audio De-embedding to Balanced Stereo Analog Out',
    control: ['RS232'], formFactor: 'HALF_RACK', rackUnits: 1, formLabel: '1RU Half-Rack',
    power: ['INTERNAL_AC'], powerLabel: 'Internal 100-240V AC',
    specialties: { seamless: true, multiview: false, hdcp23: false },
    summary: 'Broadcast-to-ProAV 3G-SDI to HDMI scaler with looped 3G-SDI output, aspect ratio control, and analog stereo audio de-embedding.'
  },
  {
    id: 'ext-116', manufacturer: 'Extron', model: 'SW4 USB Pro', category: 'AVoIP',
    hdmiIn: 0, hdmiOut: 0, resolutionTier: '1080P60', resolutionLabel: '4-Port USB 3.2 Gen 1 (5Gbps) Host Switcher',
    transports: [], usbKvm: ['USB_HOST_SWITCH', 'USB_3'],
    audioProtocols: [], physicalAudio: [],
    audioSummary: 'Switches USB 3.2 Conferencing Cameras & DSPs Among 4 Host PCs',
    control: ['RS232'], formFactor: 'HALF_RACK', rackUnits: 1, formLabel: '1RU Half-Rack / Under-Table',
    power: ['INTERNAL_AC'], powerLabel: 'External 12V DC PSU (5V/900mA per USB Port)',
    specialties: { avoipRole: 'Transceiver', avoipBandwidth: '10GbE' },
    summary: '4-port USB 3.2 Gen 1 (5Gbps) peripheral switcher allowing up to 4 host computers to share 4K USB conferencing cameras, DSPs, and HID devices.'
  },
  {
    id: 'ext-117', manufacturer: 'Extron', model: 'SW4 HD 4K PLUS', category: 'Matrix Switchers',
    hdmiIn: 4, hdmiOut: 1, resolutionTier: '4K60_444', resolutionLabel: '4x1 4K/60 4:4:4 (18Gbps) HDMI Switcher',
    transports: ['HDMI'], usbKvm: [],
    audioProtocols: [], physicalAudio: ['ANALOG_4PLUS'],
    audioSummary: 'Stereo Balanced/Unbalanced Analog Audio De-embedder',
    control: ['RS232', 'IR', 'CEC'], formFactor: 'HALF_RACK', rackUnits: 1, formLabel: '1RU Half-Rack / Under-Table',
    power: ['INTERNAL_AC'], powerLabel: 'External 12V DC PSU',
    specialties: { seamless: false, multiview: false, hdcp23: true },
    summary: '4-input 4K60 4:4:4 (18Gbps) HDMI switcher with auto-input switching, EDID Minder, analog audio de-embedding, and RS-232/IR/CEC control.'
  },
  {
    id: 'ext-118', manufacturer: 'Extron', model: 'DA4 HD 4K PLUS', category: 'Matrix Switchers',
    hdmiIn: 1, hdmiOut: 4, resolutionTier: '4K60_444', resolutionLabel: '1x4 4K/60 4:4:4 (18Gbps) HDMI Distribution Amplifier',
    transports: ['HDMI'], usbKvm: [],
    audioProtocols: [], physicalAudio: [],
    audioSummary: 'Distributes HDMI Embedded Dolby Atmos / DTS:X / 7.1 LPCM',
    control: ['RS232', 'CEC'], formFactor: 'HALF_RACK', rackUnits: 1, formLabel: '1RU Half-Rack / Under-Table',
    power: ['INTERNAL_AC'], powerLabel: 'External 12V DC PSU',
    specialties: { seamless: false, multiview: false, hdcp23: true },
    summary: '1-input, 4-output 18Gbps 4K60 4:4:4 HDMI distribution amplifier featuring EDID Minder, Key Minder, and automatic input cable equalization.'
  },
  {
    id: 'ext-119', manufacturer: 'Extron', model: 'DA2 HD 4K PLUS', category: 'Matrix Switchers',
    hdmiIn: 1, hdmiOut: 2, resolutionTier: '4K60_444', resolutionLabel: '1x2 4K/60 4:4:4 (18Gbps) HDMI Distribution Amplifier',
    transports: ['HDMI'], usbKvm: [],
    audioProtocols: [], physicalAudio: [],
    audioSummary: 'Distributes HDMI Embedded Dolby Atmos / DTS:X / 7.1 LPCM',
    control: ['CEC'], formFactor: 'SURFACE', rackUnits: 0, formLabel: '1/4 Rack / Compact Surface',
    power: ['INTERNAL_AC'], powerLabel: 'External 12V DC PSU',
    specialties: { seamless: false, multiview: false, hdcp23: true },
    summary: 'Compact 1-input, 2-output 18Gbps 4K60 4:4:4 HDMI distribution amplifier with EDID Minder, Key Minder, and automatic input cable equalization.'
  },
  {
    id: 'ext-120', manufacturer: 'Extron', model: 'DA6 HD 4K PLUS', category: 'Matrix Switchers',
    hdmiIn: 1, hdmiOut: 6, resolutionTier: '4K60_444', resolutionLabel: '1x6 4K/60 4:4:4 (18Gbps) HDMI Distribution Amplifier',
    transports: ['HDMI'], usbKvm: [],
    audioProtocols: [], physicalAudio: [],
    audioSummary: 'Distributes HDMI Embedded Dolby Atmos / DTS:X / 7.1 LPCM',
    control: ['RS232', 'CEC'], formFactor: 'HALF_RACK', rackUnits: 1, formLabel: '1RU Half-Rack',
    power: ['INTERNAL_AC'], powerLabel: 'Internal 100-240V AC',
    specialties: { seamless: false, multiview: false, hdcp23: true },
    summary: '1-input, 6-output 18Gbps 4K60 4:4:4 HDMI distribution amplifier with internal AC power supply, EDID Minder, Key Minder, and RS-232.'
  },
  {
    id: 'ext-121', manufacturer: 'Extron', model: 'DA2 HD 8K L', category: 'Matrix Switchers',
    hdmiIn: 1, hdmiOut: 2, resolutionTier: '4K60_444', resolutionLabel: '1x2 8K/60 & 5K HDMI 2.1 (40.1Gbps) Distribution Amplifier',
    transports: ['HDMI'], usbKvm: [],
    audioProtocols: [], physicalAudio: [],
    audioSummary: 'Distributes HDMI 2.1 Dolby Atmos / DTS:X / TrueHD / 7.1 LPCM',
    control: ['CEC'], formFactor: 'SURFACE', rackUnits: 0, formLabel: '1/4 Rack / Compact Surface',
    power: ['INTERNAL_AC'], powerLabel: 'External 12V DC PSU',
    specialties: { seamless: false, multiview: false, hdcp23: true },
    summary: '1-input, 2-output HDMI 2.1 (40.1Gbps) distribution amplifier supporting 8K/60, 4K/120, and 5K ultrawide displays with EDID Minder Plus and Ethernet control.'
  },
  {
    id: 'ext-122', manufacturer: 'Extron', model: 'DA4 HD 8K L', category: 'Matrix Switchers',
    hdmiIn: 1, hdmiOut: 4, resolutionTier: '4K60_444', resolutionLabel: '1x4 8K/60 & 5K HDMI 2.1 (40.1Gbps) Distribution Amplifier',
    transports: ['HDMI'], usbKvm: [],
    audioProtocols: [], physicalAudio: [],
    audioSummary: 'Distributes HDMI 2.1 Dolby Atmos / DTS:X / TrueHD / 7.1 LPCM',
    control: ['RS232', 'CEC'], formFactor: 'HALF_RACK', rackUnits: 1, formLabel: '1RU Half-Rack / Under-Table',
    power: ['INTERNAL_AC'], powerLabel: 'External 12V DC PSU',
    specialties: { seamless: false, multiview: false, hdcp23: true },
    summary: '1-input, 4-output HDMI 2.1 (40.1Gbps) distribution amplifier supporting 8K/60 and 5K with EDID Minder Plus, Key Minder, Ethernet, and RS-232 control.'
  },
  {
    id: 'ext-123', manufacturer: 'Extron', model: 'DA6 HD 8K L', category: 'Matrix Switchers',
    hdmiIn: 1, hdmiOut: 6, resolutionTier: '4K60_444', resolutionLabel: '1x6 8K/60 & 5K HDMI 2.1 (40.1Gbps) Distribution Amplifier',
    transports: ['HDMI'], usbKvm: [],
    audioProtocols: [], physicalAudio: [],
    audioSummary: 'Distributes HDMI 2.1 Dolby Atmos / DTS:X / TrueHD / 7.1 LPCM',
    control: ['RS232', 'CEC'], formFactor: 'HALF_RACK', rackUnits: 1, formLabel: '1RU Half-Rack / Under-Table',
    power: ['INTERNAL_AC'], powerLabel: 'External 12V DC PSU',
    specialties: { seamless: false, multiview: false, hdcp23: true },
    summary: '1-input, 6-output HDMI 2.1 (40.1Gbps) distribution amplifier supporting 8K/60, 4K/120, and 5K ultrawide displays with EDID Minder Plus and RS-232/Ethernet.'
  },
  {
    id: 'ext-124', manufacturer: 'Extron', model: 'DA2 HD 8K AE', category: 'Matrix Switchers',
    hdmiIn: 1, hdmiOut: 2, resolutionTier: '4K60_444', resolutionLabel: '1x2 8K/60 HDMI 2.1 DA w/ Analog Audio De-Embedding',
    transports: ['HDMI'], usbKvm: [],
    audioProtocols: [], physicalAudio: ['ANALOG_4PLUS'],
    audioSummary: '2-Ch Balanced/Unbalanced Stereo Analog Audio De-embedder + HDMI 2.1 Audio',
    control: ['CEC'], formFactor: 'SURFACE', rackUnits: 0, formLabel: '1/4 Rack / Compact Surface',
    power: ['INTERNAL_AC'], powerLabel: 'External 12V DC PSU',
    specialties: { seamless: false, multiview: false, hdcp23: true },
    summary: '1x2 HDMI 2.1 (40.1Gbps) 8K/60 and 5K distribution amplifier with integrated 2-channel balanced/unbalanced analog audio de-embedding and EDID Minder Plus.'
  },
  {
    id: 'ext-125', manufacturer: 'Extron', model: 'DA2 HD 8K AI', category: 'Matrix Switchers',
    hdmiIn: 1, hdmiOut: 2, resolutionTier: '4K60_444', resolutionLabel: '1x2 8K/60 HDMI 2.1 DA w/ Analog Audio Embedding',
    transports: ['HDMI'], usbKvm: [],
    audioProtocols: [], physicalAudio: ['ANALOG_4PLUS'],
    audioSummary: '2-Ch Balanced/Unbalanced Stereo Analog Audio Embedder (-18dB to +24dB Gain)',
    control: ['CEC'], formFactor: 'SURFACE', rackUnits: 0, formLabel: '1/4 Rack / Compact Surface',
    power: ['INTERNAL_AC'], powerLabel: 'External 12V DC PSU',
    specialties: { seamless: false, multiview: false, hdcp23: true },
    summary: '1x2 HDMI 2.1 (40.1Gbps) 8K/60 and 5K distribution amplifier that converts and embeds 2-channel stereo analog audio onto both HDMI outputs.'
  },
  {
    id: 'ext-126', manufacturer: 'Extron', model: 'DTP HD DA4 4K 230', category: 'Matrix Switchers',
    hdmiIn: 1, hdmiOut: 1, resolutionTier: '4K60_420', resolutionLabel: '1-HDMI to 4-DTP Twisted-Pair DA (230 ft) + Loop-Out',
    transports: ['HDMI', 'HDBaseT'], usbKvm: [],
    audioProtocols: [], physicalAudio: ['ANALOG_4PLUS'],
    audioSummary: 'Stereo Analog Audio Input & Loop-Through + HDMI Embedded Audio over DTP',
    control: ['RS232', 'IR', 'CEC'], formFactor: '1RU', rackUnits: 1, formLabel: '1RU Full Rack',
    power: ['INTERNAL_AC'], powerLabel: 'Internal 100-240V AC (Remote Powers DTP RX)',
    specialties: { seamless: false, multiview: false, hdcp23: false },
    summary: '1-input, 4-output DTP/HDBaseT distribution amplifier with local HDMI loop-through, sending 4K video, analog audio, and RS-232/IR up to 230 ft over CATx.'
  },
  {
    id: 'ext-127', manufacturer: 'Extron', model: 'DTP HD DA8 4K 230', category: 'Matrix Switchers',
    hdmiIn: 1, hdmiOut: 1, resolutionTier: '4K60_420', resolutionLabel: '1-HDMI to 8-DTP Twisted-Pair DA (230 ft) + Loop-Out',
    transports: ['HDMI', 'HDBaseT'], usbKvm: [],
    audioProtocols: [], physicalAudio: ['ANALOG_4PLUS'],
    audioSummary: 'Stereo Analog Audio Input & Loop-Through + HDMI Embedded Audio over DTP',
    control: ['RS232', 'IR', 'CEC'], formFactor: '1RU', rackUnits: 1, formLabel: '1RU Full Rack',
    power: ['INTERNAL_AC'], powerLabel: 'Internal 100-240V AC (Remote Powers DTP RX)',
    specialties: { seamless: false, multiview: false, hdcp23: false },
    summary: '1-input, 8-output DTP/HDBaseT distribution amplifier with local HDMI loop-through, distributing 4K video, analog audio, and RS-232/IR up to 230 ft over CATx.'
  },
  {
    id: 'ext-128', manufacturer: 'Extron', model: 'DTP HD DA4 4K 330', category: 'Matrix Switchers',
    hdmiIn: 1, hdmiOut: 1, resolutionTier: '4K60_420', resolutionLabel: '1-HDMI to 4-DTP Long-Distance DA (330 ft) + Loop-Out',
    transports: ['HDMI', 'HDBaseT'], usbKvm: [],
    audioProtocols: [], physicalAudio: ['ANALOG_4PLUS'],
    audioSummary: 'Stereo Analog Audio Input & Loop-Through + HDMI Embedded Audio over DTP',
    control: ['RS232', 'IR', 'CEC'], formFactor: '1RU', rackUnits: 1, formLabel: '1RU Full Rack',
    power: ['INTERNAL_AC'], powerLabel: 'Internal 100-240V AC (Remote Powers DTP RX)',
    specialties: { seamless: false, multiview: false, hdcp23: false },
    summary: 'Long-distance 1-input, 4-output DTP/HDBaseT distribution amplifier with HDMI loop-through extending video, analog audio, and RS-232/IR up to 330 ft over CATx.'
  },
  {
    id: 'ext-129', manufacturer: 'Extron', model: 'DTP HD DA8 4K 330', category: 'Matrix Switchers',
    hdmiIn: 1, hdmiOut: 1, resolutionTier: '4K60_420', resolutionLabel: '1-HDMI to 8-DTP Long-Distance DA (330 ft) + Loop-Out',
    transports: ['HDMI', 'HDBaseT'], usbKvm: [],
    audioProtocols: [], physicalAudio: ['ANALOG_4PLUS'],
    audioSummary: 'Stereo Analog Audio Input & Loop-Through + HDMI Embedded Audio over DTP',
    control: ['RS232', 'IR', 'CEC'], formFactor: '1RU', rackUnits: 1, formLabel: '1RU Full Rack',
    power: ['INTERNAL_AC'], powerLabel: 'Internal 100-240V AC (Remote Powers DTP RX)',
    specialties: { seamless: false, multiview: false, hdcp23: false },
    summary: 'Long-distance 1-input, 8-output DTP/HDBaseT distribution amplifier with HDMI loop-through extending video, analog audio, and RS-232/IR up to 330 ft over CATx.'
  },
  {
    id: 'ext-130', manufacturer: 'Extron', model: 'DP DA2', category: 'Matrix Switchers',
    hdmiIn: 0, hdmiOut: 0, resolutionTier: '1080P60', resolutionLabel: '1x2 Dual-Mode DisplayPort Distribution Amplifier',
    transports: ['DisplayPort'], usbKvm: [],
    audioProtocols: [], physicalAudio: [],
    audioSummary: 'Distributes DisplayPort Embedded Multi-Channel Digital Audio',
    control: ['RS232'], formFactor: 'HALF_RACK', rackUnits: 1, formLabel: '1RU Half-Rack',
    power: ['INTERNAL_AC'], powerLabel: 'External 12V DC PSU',
    specialties: { seamless: false, multiview: false, hdcp23: false },
    summary: '1-input, 2-output Dual-Mode DisplayPort (DP++) distribution amplifier supporting 2560x1600 @ 60Hz, EDID Minder, Key Minder, and RS-232 output muting.'
  },
  {
    id: 'ext-131', manufacturer: 'Extron', model: 'DA4 12G HD-SDI', category: 'Matrix Switchers',
    hdmiIn: 0, hdmiOut: 0, resolutionTier: '4K60_444', resolutionLabel: '1x4 12G-SDI / 6G-SDI / 3G-SDI Distribution Amplifier',
    transports: ['SDI'], usbKvm: [],
    audioProtocols: [], physicalAudio: [],
    audioSummary: 'Passes up to 16 Channels of Embedded SDI Digital Audio & Ancillary Data',
    control: [], formFactor: 'SURFACE', rackUnits: 0, formLabel: '1/4 Rack / Compact Broadcast Box',
    power: ['INTERNAL_AC'], powerLabel: 'External 12V DC PSU',
    specialties: { seamless: false, multiview: false, hdcp23: false },
    summary: '1-input, 4-output multi-rate 12G-SDI distribution amplifier with automatic input cable equalization (up to 230 ft @ 12G) and automatic output reclocking.'
  },
  {
    id: 'ext-132', manufacturer: 'Extron', model: 'DA 6A', category: 'DSPs',
    hdmiIn: 0, hdmiOut: 0, resolutionTier: '1080P60', resolutionLabel: '1x6 Balanced/Unbalanced Stereo Audio Distribution Amplifier',
    transports: [], usbKvm: [],
    audioProtocols: [], physicalAudio: ['ANALOG_8PLUS'],
    audioSummary: '1x Stereo Balanced/Unbalanced Line In to 6x Isolated Stereo Line Outputs',
    control: [], formFactor: 'HALF_RACK', rackUnits: 1, formLabel: '1RU Half-Rack',
    power: ['INTERNAL_AC'], powerLabel: 'Internal 100-240V AC',
    specialties: { aecChannels: 0, danteChannels: 0 },
    summary: '1RU half-rack 1-input, 6-output stereo analog audio distribution amplifier with selectable 0 dB or +6 dB gain and buffered captive screw outputs.'
  },
  {
    id: 'cre-02', manufacturer: 'Crestron', model: 'DM-MD16X16-CPU3', category: 'Matrix Switchers',
    hdmiIn: 16, hdmiOut: 16, resolutionTier: '4K60_444', resolutionLabel: '4K/60 4:4:4 Modular Cardframe',
    transports: ['HDMI', 'HDBaseT'], usbKvm: ['USB_HOST_SWITCH'],
    audioProtocols: ['Dante', 'AES67'], physicalAudio: ['ANALOG_8PLUS'],
    audioSummary: '16x16 Modular Audio/Video Matrix Routing',
    control: ['RS232', 'CEC', 'CONTROL_SUBNET'], formFactor: '3RU_PLUS', rackUnits: 6, formLabel: '6RU Modular Chassis',
    power: ['INTERNAL_AC', 'REDUNDANT_PSU'], powerLabel: 'Internal AC (Optional Redundant PSU)',
    specialties: { seamless: true, multiview: false, hdcp23: true },
    summary: 'Large-venue 16x16 DigitalMedia 4K60 4:4:4 modular matrix switcher with USB HID routing and private network mode.'
  },
  {
    id: 'cre-03', manufacturer: 'Crestron', model: 'HD-MD4X2-4KZ-E', category: 'Matrix Switchers',
    hdmiIn: 4, hdmiOut: 2, resolutionTier: '4K60_444', resolutionLabel: '4K/60 4:4:4 HDR10+ (18Gbps)',
    transports: ['HDMI'], usbKvm: [], audioProtocols: [],
    physicalAudio: ['ANALOG_4PLUS'], audioSummary: '2x Stereo Balanced/Unbalanced Analog De-embed',
    control: ['RS232', 'CEC'], formFactor: '1RU', rackUnits: 1, formLabel: '1RU Rack / Surface',
    power: ['POE'], powerLabel: 'PoE (802.3af) or 24V DC',
    specialties: { seamless: false, multiview: false, hdcp23: true },
    summary: '4x2 4K60 4:4:4 HDR HDMI matrix switcher with analog audio de-embedding and auto-switching.'
  },
  {
    id: 'cre-04', manufacturer: 'Crestron', model: 'DMPS3-4K-350-C', category: 'Matrix Switchers',
    hdmiIn: 6, hdmiOut: 2, resolutionTier: '4K60_420', resolutionLabel: '4K/60 4:2:0 Scaling Presentation',
    transports: ['HDMI', 'HDBaseT'], usbKvm: [], audioProtocols: [],
    physicalAudio: ['AEC', 'PHANTOM', 'ANALOG_8PLUS', 'HIGH_Z_70V', 'LOW_Z'],
    audioSummary: '6x Mic/Line w/ AEC, 6x4 DSP, Integrated 50W 70V/100V or 2x25W Amp',
    control: ['RS232', 'RELAY', 'IR', 'GPIO', 'CONTROL_SUBNET'], formFactor: '3RU_PLUS', rackUnits: 3, formLabel: '3RU Full Rack',
    power: ['INTERNAL_AC'], powerLabel: 'Internal 100-240V AC',
    specialties: { seamless: true, multiview: false, hdcp23: false },
    summary: 'Complete 3-Series 4K DigitalMedia presentation system combining 9x4 matrix, dual scalers, AEC DSP, amplifier, and control engine.'
  },
  {
    id: 'cre-05', manufacturer: 'Crestron', model: 'DM-NVX-363', category: 'AVoIP',
    hdmiIn: 2, hdmiOut: 1, resolutionTier: '4K60_444', resolutionLabel: '4K/60 4:4:4 HDR10 1GbE',
    transports: ['HDMI', 'AVoIP_1G'], usbKvm: ['USB_HOST_SWITCH'],
    audioProtocols: ['Dante', 'AES67'], physicalAudio: ['ANALOG_4PLUS'],
    audioSummary: '8-Ch Dante/AES67 + Stereo Analog Breakaway',
    control: ['RS232', 'IR', 'CEC'], formFactor: 'HALF_RACK', rackUnits: 1, formLabel: '1RU Half-Rack / Surface',
    power: ['POE'], powerLabel: 'PoE+ (802.3at) or 24V DC',
    specialties: { avoipRole: 'Transceiver', avoipBandwidth: '1GbE' },
    summary: '4K60 4:4:4 HDR AV-over-IP encoder/decoder transceiver with 2 HDMI inputs, 1 HDMI output, USB 2.0 routing, and Dante/AES67.'
  },
  {
    id: 'cre-06', manufacturer: 'Crestron', model: 'DM-NVX-352C', category: 'AVoIP',
    hdmiIn: 2, hdmiOut: 1, resolutionTier: '4K60_444', resolutionLabel: '4K/60 4:4:4 Card Blade',
    transports: ['HDMI', 'AVoIP_1G'], usbKvm: [],
    audioProtocols: ['Dante', 'AES67'], physicalAudio: [],
    audioSummary: 'Dante / AES67 Network Audio Encode & Decode',
    control: ['CEC'], formFactor: '3RU_PLUS', rackUnits: 3, formLabel: 'DMF-CI-8 Card Chassis Blade',
    power: ['INTERNAL_AC'], powerLabel: 'Chassis Powered (DMF-CI-8)',
    specialties: { avoipRole: 'Transceiver', avoipBandwidth: '1GbE' },
    summary: 'High-density card-based DM NVX 4K60 4:4:4 encoder/decoder with Dante and AES67 support for rack cardframes.'
  },
  {
    id: 'cre-07', manufacturer: 'Crestron', model: 'DM-NVX-E30', category: 'AVoIP',
    hdmiIn: 1, hdmiOut: 1, resolutionTier: '4K60_444', resolutionLabel: '4K/60 4:4:4 HDR10 1GbE',
    transports: ['HDMI', 'AVoIP_1G'], usbKvm: [],
    audioProtocols: ['AES67'], physicalAudio: ['ANALOG_4PLUS'],
    audioSummary: 'AES67 Audio + Stereo Analog De-embed',
    control: ['CEC'], formFactor: 'SURFACE', rackUnits: 0, formLabel: 'Compact Surface / Under-Table',
    power: ['POE'], powerLabel: 'PoE (802.3af)',
    specialties: { avoipRole: 'Encoder', avoipBandwidth: '1GbE' },
    summary: 'Compact, fanless 4K60 4:4:4 DM NVX encoder with HDMI pass-through and AES67 audio streaming.'
  },
  {
    id: 'cre-08', manufacturer: 'Crestron', model: 'DM-NVX-D200', category: 'AVoIP',
    hdmiIn: 0, hdmiOut: 1, resolutionTier: '4K60_444', resolutionLabel: '4K/60 4:4:4 Scaling Decoder',
    transports: ['HDMI', 'AVoIP_1G'], usbKvm: [],
    audioProtocols: ['AES67'], physicalAudio: ['ANALOG_4PLUS'],
    audioSummary: 'AES67 Receive + Analog Stereo Line Out',
    control: ['RS232', 'IR', 'CEC'], formFactor: 'SURFACE', rackUnits: 0, formLabel: 'Ultra-Compact Behind-Display',
    power: ['POE'], powerLabel: 'PoE (802.3af)',
    specialties: { avoipRole: 'Decoder', avoipBandwidth: '1GbE' },
    summary: 'Slim behind-display 4K60 4:4:4 DM NVX scaling decoder with RS-232/IR/CEC display control.'
  },
  {
    id: 'cre-09', manufacturer: 'Crestron', model: 'CP4N', category: 'Control Processors',
    hdmiIn: 0, hdmiOut: 0, resolutionTier: '1080P60', resolutionLabel: '4-Series Control Engine',
    transports: [], usbKvm: [], audioProtocols: [],
    physicalAudio: [], audioSummary: 'No Audio I/O',
    control: ['RS232', 'RELAY', 'IR', 'GPIO', 'CONTROL_SUBNET'],
    formFactor: '1RU', rackUnits: 1, formLabel: '1RU Full Rack',
    power: ['POE', 'INTERNAL_AC'], powerLabel: 'PoE (802.3af) or 24V DC',
    specialties: { serialPorts: 3, relayPorts: 8, controlSubnet: true },
    summary: '4-Series rack-mount control system with isolated Control Subnet gigabit switch, 3 COM ports, 8 IR, 8 relays, and 8 Versiport I/O.'
  },
  {
    id: 'cre-10', manufacturer: 'Crestron', model: 'RMC4', category: 'Control Processors',
    hdmiIn: 0, hdmiOut: 0, resolutionTier: '1080P60', resolutionLabel: '4-Series Room Controller',
    transports: [], usbKvm: [], audioProtocols: [],
    physicalAudio: [], audioSummary: 'No Audio I/O',
    control: ['RS232', 'RELAY', 'IR', 'GPIO'],
    formFactor: 'SURFACE', rackUnits: 0, formLabel: 'Compact Surface / Behind-Display',
    power: ['POE'], powerLabel: 'PoE (802.3af)',
    specialties: { serialPorts: 1, relayPorts: 2, controlSubnet: false },
    summary: 'Compact PoE-powered 4-Series control processor ideal for single-display conference rooms and classrooms.'
  },
  {
    id: 'cre-11', manufacturer: 'Crestron', model: 'DIN-AP4', category: 'Control Processors',
    hdmiIn: 0, hdmiOut: 0, resolutionTier: '1080P60', resolutionLabel: 'DIN-Rail 4-Series Controller',
    transports: [], usbKvm: [], audioProtocols: [],
    physicalAudio: [], audioSummary: 'No Audio I/O',
    control: ['RS232', 'RELAY', 'IR', 'GPIO'],
    formFactor: 'SURFACE', rackUnits: 0, formLabel: 'DIN-Rail Enclosure',
    power: ['POE'], powerLabel: 'PoE (802.3af) or 24V Cresnet',
    specialties: { serialPorts: 2, relayPorts: 4, controlSubnet: false },
    summary: 'DIN-rail mountable 4-Series automation processor with Cresnet master, RS-232, IR, relays, and Versiport I/O.'
  },
  {
    id: 'cre-12', manufacturer: 'Crestron', model: 'AMP-X300', category: 'Amplifiers',
    hdmiIn: 0, hdmiOut: 0, resolutionTier: '1080P60', resolutionLabel: 'Power Amplifier',
    transports: [], usbKvm: [], audioProtocols: [],
    physicalAudio: ['ANALOG_4PLUS', 'HIGH_Z_70V', 'LOW_Z'],
    audioSummary: '4x 75W @ 4Ω/8Ω or 2x 150W Bridged @ 70V/100V',
    control: ['GPIO'], formFactor: 'HALF_RACK', rackUnits: 1, formLabel: '1RU Half-Rack',
    power: ['INTERNAL_AC'], powerLabel: 'Internal 100-240V AC',
    specialties: { ampChannels: 4, ampWattage: 300, ampTopology: '70V/100V & Low-Z' },
    summary: 'Versatile 4-channel 300W commercial amplifier configurable for Low-Z or bridged 70V/100V distributed speaker systems.'
  },
  {
    id: 'cre-13', manufacturer: 'Crestron', model: 'Crestron 75" 4K Commercial Display + AirMedia', category: 'Commercial Displays',
    hdmiIn: 3, hdmiOut: 0, resolutionTier: '4K60_444', resolutionLabel: '75" 4K/60 Commercial Panel',
    transports: ['HDMI', 'USB-C'], usbKvm: [], audioProtocols: [],
    physicalAudio: ['ANALOG_4PLUS'], audioSummary: 'Stereo Line Out + Integrated 2x15W Speakers',
    control: ['RS232', 'CEC'], formFactor: 'VESA_DISPLAY', rackUnits: 0, formLabel: '75" VESA Commercial Display',
    power: ['INTERNAL_AC'], powerLabel: 'Internal 100-240V AC (18/7 Rated)',
    specialties: { screenInches: 75, brightnessNits: 500, dutyCycle: '18/7' },
    summary: '75-inch 4K60 commercial conference room display with 3x HDMI, USB-C input, RS-232/CEC control, and native XiO Cloud management.'
  },
  {
    id: 'cre-14', manufacturer: 'Crestron', model: 'DSP-1280', category: 'DSPs',
    hdmiIn: 0, hdmiOut: 0, resolutionTier: '1080P60', resolutionLabel: 'Avia 12x8 Digital Signal Processor',
    transports: [], usbKvm: [], audioProtocols: [],
    physicalAudio: ['PHANTOM', 'ANALOG_8PLUS'],
    audioSummary: '12x Balanced Mic/Line In (48V Phantom), 8x Balanced Line Out, 12x8 Matrix DSP',
    control: ['GPIO'], formFactor: '1RU', rackUnits: 1, formLabel: '1RU Full Rack',
    power: ['INTERNAL_AC'], powerLabel: 'Internal 100-240V AC',
    specialties: { aecChannels: 0, danteChannels: 0 },
    summary: '1RU 12x8 Avia digital signal processor for sound reinforcement, room combining, and multi-zone audio mixing without AEC or Dante.'
  },
  {
    id: 'cre-15', manufacturer: 'Crestron', model: 'DSP-1281', category: 'DSPs',
    hdmiIn: 0, hdmiOut: 0, resolutionTier: '1080P60', resolutionLabel: 'Avia 12x8 DSP w/ Dante',
    transports: [], usbKvm: [], audioProtocols: ['Dante', 'AES67'],
    physicalAudio: ['PHANTOM', 'ANALOG_8PLUS'],
    audioSummary: '12x Mic/Line In (48V Phantom), 8x Line Out, 32x32 Dante / AES67',
    control: ['GPIO'], formFactor: '1RU', rackUnits: 1, formLabel: '1RU Full Rack',
    power: ['INTERNAL_AC'], powerLabel: 'Internal 100-240V AC',
    specialties: { aecChannels: 0, danteChannels: 32 },
    summary: '12x8 Avia networked digital signal processor featuring 32x32 Dante/AES67 audio networking and 20 analog I/O channels.'
  },
  {
    id: 'cre-16', manufacturer: 'Crestron', model: 'DSP-1282', category: 'DSPs',
    hdmiIn: 0, hdmiOut: 0, resolutionTier: '1080P60', resolutionLabel: 'Avia 12x8 Conferencing DSP w/ AEC & USB',
    transports: [], usbKvm: ['USB_AUDIO'], audioProtocols: ['Dante', 'AES67', 'USB_Audio'],
    physicalAudio: ['AEC', 'PHANTOM', 'ANALOG_8PLUS'],
    audioSummary: '12x Mic/Line In (48V + 12x AEC), 8x Line Out, 32x32 Dante, USB Audio',
    control: ['GPIO'], formFactor: '1RU', rackUnits: 1, formLabel: '1RU Full Rack',
    power: ['INTERNAL_AC'], powerLabel: 'Internal 100-240V AC',
    specialties: { aecChannels: 12, danteChannels: 32 },
    summary: '12x8 Avia conferencing DSP equipped with 12 channels of AEC, 32x32 Dante/AES67, and USB soft-codec audio bridging.'
  },
  {
    id: 'cre-17', manufacturer: 'Crestron', model: 'DSP-1283', category: 'DSPs',
    hdmiIn: 0, hdmiOut: 0, resolutionTier: '1080P60', resolutionLabel: 'Avia 12x8 Conferencing DSP w/ AEC & VoIP',
    transports: [], usbKvm: ['USB_AUDIO'], audioProtocols: ['Dante', 'AES67', 'USB_Audio'],
    physicalAudio: ['AEC', 'PHANTOM', 'ANALOG_8PLUS'],
    audioSummary: '12x Mic/Line In (48V + 12x AEC), 8x Line Out, Dual-Line VoIP, 32x32 Dante, USB Audio',
    control: ['GPIO'], formFactor: '1RU', rackUnits: 1, formLabel: '1RU Full Rack',
    power: ['INTERNAL_AC'], powerLabel: 'Internal 100-240V AC',
    specialties: { aecChannels: 12, danteChannels: 32 },
    summary: 'Flagship 12x8 Avia conferencing DSP combining 12 AEC channels, dual-line SIP VoIP, 32x32 Dante/AES67, and USB audio.'
  },
  {
    id: 'cre-18', manufacturer: 'Crestron', model: 'DSP-860', category: 'DSPs',
    hdmiIn: 0, hdmiOut: 0, resolutionTier: '1080P60', resolutionLabel: 'Compact 8x6 Digital Signal Processor',
    transports: [], usbKvm: ['USB_AUDIO'], audioProtocols: ['USB_Audio'],
    physicalAudio: ['AEC', 'PHANTOM', 'ANALOG_8PLUS'],
    audioSummary: '8x Mic/Line In (48V + 4x AEC), 6x Balanced Line Out, USB Audio',
    control: ['GPIO'], formFactor: 'HALF_RACK', rackUnits: 1, formLabel: '1RU Half-Rack',
    power: ['INTERNAL_AC'], powerLabel: 'External 24V DC PSU',
    specialties: { aecChannels: 4, danteChannels: 0 },
    summary: 'Compact half-rack 8x6 audio DSP with 4 AEC channels, 48V phantom power, and USB audio for small-to-medium conference rooms.'
  },
  {
    id: 'cre-19', manufacturer: 'Crestron', model: 'AMP-X500', category: 'Amplifiers',
    hdmiIn: 0, hdmiOut: 0, resolutionTier: '1080P60', resolutionLabel: '500W 4-Ch Commercial Power Amplifier',
    transports: [], usbKvm: [], audioProtocols: [],
    physicalAudio: ['ANALOG_4PLUS', 'HIGH_Z_70V', 'LOW_Z'],
    audioSummary: '4x 125W @ 4Ω/8Ω or 2x 250W Bridged @ 70V/100V',
    control: ['GPIO'], formFactor: 'HALF_RACK', rackUnits: 1, formLabel: '1RU Half-Rack',
    power: ['INTERNAL_AC'], powerLabel: 'Internal 100-240V AC',
    specialties: { ampChannels: 4, ampWattage: 500, ampTopology: '70V/100V & Low-Z' },
    summary: 'Compact 1RU half-rack 4-channel 500W commercial amplifier selectable per channel pair for Low-Z or 70V/100V distributed audio.'
  },
  {
    id: 'cre-20', manufacturer: 'Crestron', model: 'AMP-2210T', category: 'Amplifiers',
    hdmiIn: 0, hdmiOut: 0, resolutionTier: '1080P60', resolutionLabel: '2x 210W 70V/100V Commercial Amplifier',
    transports: [], usbKvm: [], audioProtocols: [],
    physicalAudio: ['HIGH_Z_70V', 'LOW_Z'],
    audioSummary: '2x 210W @ 4Ω/8Ω/70V/100V Direct-Drive',
    control: ['RS232', 'GPIO'], formFactor: '1RU', rackUnits: 1, formLabel: '1RU Full Rack',
    power: ['INTERNAL_AC'], powerLabel: 'Internal 100-240V AC',
    specialties: { ampChannels: 2, ampWattage: 420, ampTopology: '70V/100V & Low-Z' },
    summary: '1RU 2-channel 420W commercial power amplifier supporting direct 70V/100V constant-voltage or Low-Z speaker loads.'
  },
  {
    id: 'cre-21', manufacturer: 'Crestron', model: 'AMP-3210T', category: 'Amplifiers',
    hdmiIn: 0, hdmiOut: 0, resolutionTier: '1080P60', resolutionLabel: '3x 210W 70V/100V Commercial Amplifier',
    transports: [], usbKvm: [], audioProtocols: [],
    physicalAudio: ['HIGH_Z_70V', 'LOW_Z'],
    audioSummary: '3x 210W @ 4Ω/8Ω/70V/100V (L/C/R + Distributed Zone)',
    control: ['RS232', 'GPIO'], formFactor: '1RU', rackUnits: 1, formLabel: '1RU Full Rack',
    power: ['INTERNAL_AC'], powerLabel: 'Internal 100-240V AC',
    specialties: { ampChannels: 3, ampWattage: 630, ampTopology: '70V/100V & Low-Z' },
    summary: '3-channel 630W commercial amplifier ideal for LCR presentation rooms or dual-zone 70V/100V distributed sound systems.'
  },
  {
    id: 'cre-22', manufacturer: 'Crestron', model: 'AMP-4600', category: 'Amplifiers',
    hdmiIn: 0, hdmiOut: 0, resolutionTier: '1080P60', resolutionLabel: '4x 600W High-Power Commercial Amplifier',
    transports: [], usbKvm: [], audioProtocols: [],
    physicalAudio: ['ANALOG_4PLUS', 'HIGH_Z_70V', 'LOW_Z'],
    audioSummary: '4x 600W @ 4Ω/8Ω/70V/100V (2400W Total)',
    control: ['RS232', 'GPIO'], formFactor: '2RU', rackUnits: 2, formLabel: '2RU Full Rack',
    power: ['INTERNAL_AC'], powerLabel: 'Internal 100-240V AC',
    specialties: { ampChannels: 4, ampWattage: 2400, ampTopology: '70V/100V & Low-Z' },
    summary: 'High-power 2RU 4-channel 2400W commercial amplifier engineered for auditoriums, gymnasiums, and large 70V/100V speaker zones.'
  },
  {
    id: 'cre-23', manufacturer: 'Crestron', model: 'AMP-8150', category: 'Amplifiers',
    hdmiIn: 0, hdmiOut: 0, resolutionTier: '1080P60', resolutionLabel: '8x 150W Multi-Zone Commercial Amplifier',
    transports: [], usbKvm: [], audioProtocols: [],
    physicalAudio: ['ANALOG_8PLUS', 'HIGH_Z_70V', 'LOW_Z'],
    audioSummary: '8x 150W @ 4Ω/8Ω or 4x 300W Bridged @ 70V/100V (1200W Total)',
    control: ['RS232', 'GPIO'], formFactor: '2RU', rackUnits: 2, formLabel: '2RU Full Rack',
    power: ['INTERNAL_AC'], powerLabel: 'Internal 100-240V AC',
    specialties: { ampChannels: 8, ampWattage: 1200, ampTopology: '70V/100V & Low-Z' },
    summary: '8-channel 1200W multi-zone commercial power amplifier with independent channel-pair bridging for 70V/100V or Low-Z speakers.'
  },
  {
    id: 'cre-24', manufacturer: 'Crestron', model: 'DM-NAX-4ZSA-50', category: 'Amplifiers',
    hdmiIn: 0, hdmiOut: 0, resolutionTier: '1080P60', resolutionLabel: '4-Zone AoIP Networked DSP Amplifier',
    transports: [], usbKvm: [], audioProtocols: ['Dante', 'AES67'],
    physicalAudio: ['ANALOG_4PLUS', 'LOW_Z'],
    audioSummary: '8x 50W (4 Stereo Zones) @ 4Ω/8Ω + 4x Line Out + Dante/AES67 + Built-in DSP',
    control: ['GPIO'], formFactor: '1RU', rackUnits: 1, formLabel: '1RU Full Rack',
    power: ['INTERNAL_AC'], powerLabel: 'Internal 100-240V AC',
    specialties: { ampChannels: 8, ampWattage: 400, ampTopology: 'Low-Z' },
    summary: '4-zone (8-channel) DM NAX networked Audio-over-IP amplifier with native Dante/AES67 streaming, local line inputs, and integrated DSP.'
  },
  {
    id: 'cre-25', manufacturer: 'Crestron', model: 'DM-NAX-8ZSA', category: 'Amplifiers',
    hdmiIn: 0, hdmiOut: 0, resolutionTier: '1080P60', resolutionLabel: '8-Zone AoIP Networked DSP Amplifier',
    transports: [], usbKvm: [], audioProtocols: ['Dante', 'AES67'],
    physicalAudio: ['ANALOG_8PLUS', 'LOW_Z'],
    audioSummary: '16x 150W (8 Stereo Zones) @ 4Ω/8Ω + 8x Line In + Dante/AES67 + DSP',
    control: ['GPIO'], formFactor: '2RU', rackUnits: 2, formLabel: '2RU Full Rack',
    power: ['INTERNAL_AC'], powerLabel: 'Internal 100-240V AC',
    specialties: { ampChannels: 8, ampWattage: 2400, ampTopology: 'Low-Z' },
    summary: 'High-density 8-zone DM NAX Audio-over-IP amplifier delivering 150W per channel across 8 stereo zones with Dante/AES67 and onboard DSP.'
  },
  {
    id: 'cre-26', manufacturer: 'Crestron', model: 'DM-NAX-2XLMA', category: 'Amplifiers',
    hdmiIn: 0, hdmiOut: 0, resolutionTier: '1080P60', resolutionLabel: 'Compact PoE+ AoIP Streaming Amplifier',
    transports: [], usbKvm: [], audioProtocols: ['Dante', 'AES67'],
    physicalAudio: ['ANALOG_4PLUS', 'LOW_Z'],
    audioSummary: '2x 25W @ 4Ω/8Ω + Line In/Out + Dante/AES67 + Built-in DSP',
    control: [], formFactor: 'SURFACE', rackUnits: 0, formLabel: 'Compact Surface / Behind-Display',
    power: ['POE'], powerLabel: 'PoE+ (802.3at) or 24V DC',
    specialties: { ampChannels: 2, ampWattage: 50, ampTopology: 'Low-Z' },
    summary: 'PoE+ powered compact DM NAX networked amplifier with Dante/AES67 audio streaming, local analog I/O, and onboard DSP.'
  },
  {
    id: 'cre-27', manufacturer: 'Crestron', model: 'AMP-X75', category: 'Amplifiers',
    hdmiIn: 0, hdmiOut: 0, resolutionTier: '1080P60', resolutionLabel: '150W Compact 2-Ch Commercial Amplifier',
    transports: [], usbKvm: [], audioProtocols: [],
    physicalAudio: ['HIGH_Z_70V', 'LOW_Z'],
    audioSummary: '2x 75W @ 4Ω/8Ω or 1x 150W Bridged @ 70V/100V',
    control: ['GPIO'], formFactor: 'HALF_RACK', rackUnits: 1, formLabel: '1RU Half-Rack / Surface',
    power: ['INTERNAL_AC'], powerLabel: 'Internal 100-240V AC',
    specialties: { ampChannels: 2, ampWattage: 150, ampTopology: '70V/100V & Low-Z' },
    summary: 'Ultra-compact fanless 2-channel 75W/ch commercial amplifier bridgeable to 150W at 70V/100V for small meeting spaces and classrooms.'
  },
  {
    id: 'cre-28', manufacturer: 'Crestron', model: 'AMP-275', category: 'Amplifiers',
    hdmiIn: 0, hdmiOut: 0, resolutionTier: '1080P60', resolutionLabel: '2x 75W Fanless Commercial Power Amplifier',
    transports: [], usbKvm: [], audioProtocols: [],
    physicalAudio: ['LOW_Z'],
    audioSummary: '2x 75W @ 4Ω/8Ω (150W Total, Convection-Cooled)',
    control: ['RS232', 'GPIO'], formFactor: 'HALF_RACK', rackUnits: 1, formLabel: '1RU Half-Rack',
    power: ['INTERNAL_AC'], powerLabel: 'Internal 100-240V AC',
    specialties: { ampChannels: 2, ampWattage: 150, ampTopology: 'Low-Z' },
    summary: 'Convection-cooled 2-channel 75W/ch Low-Z commercial power amplifier in a half-rack chassis with auto-standby and RS-232/GPIO.'
  },
  {
    id: 'cre-29', manufacturer: 'Crestron', model: 'AMP-475', category: 'Amplifiers',
    hdmiIn: 0, hdmiOut: 0, resolutionTier: '1080P60', resolutionLabel: '4x 75W Fanless Commercial Power Amplifier',
    transports: [], usbKvm: [], audioProtocols: [],
    physicalAudio: ['ANALOG_4PLUS', 'LOW_Z'],
    audioSummary: '4x 75W @ 4Ω/8Ω (300W Total, Convection-Cooled)',
    control: ['RS232', 'GPIO'], formFactor: '1RU', rackUnits: 1, formLabel: '1RU Full Rack',
    power: ['INTERNAL_AC'], powerLabel: 'Internal 100-240V AC',
    specialties: { ampChannels: 4, ampWattage: 300, ampTopology: 'Low-Z' },
    summary: 'Fanless 1RU 4-channel 75W/ch Low-Z commercial power amplifier engineered for multi-zone background music and conferencing rooms.'
  },
  {
    id: 'cre-30', manufacturer: 'Crestron', model: 'AMP-875', category: 'Amplifiers',
    hdmiIn: 0, hdmiOut: 0, resolutionTier: '1080P60', resolutionLabel: '8x 75W Multi-Channel Commercial Amplifier',
    transports: [], usbKvm: [], audioProtocols: [],
    physicalAudio: ['ANALOG_8PLUS', 'LOW_Z'],
    audioSummary: '8x 75W @ 4Ω/8Ω (600W Total, Bus Matrix Input Routing)',
    control: ['RS232', 'GPIO'], formFactor: '1RU', rackUnits: 1, formLabel: '1RU Full Rack',
    power: ['INTERNAL_AC'], powerLabel: 'Internal 100-240V AC',
    specialties: { ampChannels: 8, ampWattage: 600, ampTopology: 'Low-Z' },
    summary: 'High-density 1RU 8-channel 75W/ch Low-Z commercial power amplifier with flexible bus/discrete input routing across 8 speaker zones.'
  },
  {
    id: 'cre-31', manufacturer: 'Crestron', model: 'DM-NVX-384', category: 'AVoIP',
    hdmiIn: 2, hdmiOut: 1, resolutionTier: '4K60_444', resolutionLabel: '5K / 4K60 4:4:4 4x1 Switcher-Encoder/Decoder + Multiview',
    transports: ['HDMI', 'USB-C', 'AVoIP_1G'], usbKvm: ['USB_HOST_SWITCH', 'USB_3', 'USB_C_PD'],
    audioProtocols: ['Dante', 'AES67'], physicalAudio: ['ANALOG_4PLUS'],
    audioSummary: 'Dante / AES67 + Stereo Balanced Analog Embed/De-embed',
    control: ['RS232', 'IR', 'CEC'], formFactor: 'HALF_RACK', rackUnits: 1, formLabel: '1RU Half-Rack / Surface',
    power: ['POE_PLUS_PLUS', 'INTERNAL_AC'], powerLabel: 'PoE++ (802.3bt) or 24V DC (USB-C PD)',
    specialties: { avoipRole: 'Transceiver', avoipBandwidth: '1GbE' },
    summary: 'Flagship 5K/4K60 4:4:4 4x1 DM NVX encoder/decoder featuring 2x HDMI + 2x USB-C inputs, 6-stream Multiview, USB 3.0 routing, and Dante/AES67.'
  },
  {
    id: 'cre-32', manufacturer: 'Crestron', model: 'DM-NVX-385', category: 'AVoIP',
    hdmiIn: 2, hdmiOut: 1, resolutionTier: '4K60_444', resolutionLabel: '5K / 4K60 4:4:4 4x1 Transceiver w/ Surround Downmixing',
    transports: ['HDMI', 'USB-C', 'AVoIP_1G'], usbKvm: ['USB_HOST_SWITCH', 'USB_3', 'USB_C_PD'],
    audioProtocols: ['Dante', 'AES67'], physicalAudio: ['ANALOG_4PLUS'],
    audioSummary: '7.1 Surround Downmixing + Dante / AES67 + Analog Line Out',
    control: ['RS232', 'IR', 'CEC'], formFactor: 'HALF_RACK', rackUnits: 1, formLabel: '1RU Half-Rack / Surface',
    power: ['POE_PLUS_PLUS', 'INTERNAL_AC'], powerLabel: 'PoE++ (802.3bt) or 24V DC (USB-C PD)',
    specialties: { avoipRole: 'Transceiver', avoipBandwidth: '1GbE' },
    summary: '5K/4K60 4:4:4 4x1 DM NVX transceiver adding 7.1 surround sound downmixing to 2x HDMI + 2x USB-C inputs, 6-stream Multiview, and Dante/AES67.'
  },
  {
    id: 'cre-33', manufacturer: 'Crestron', model: 'DM-NVX-384C', category: 'AVoIP',
    hdmiIn: 2, hdmiOut: 1, resolutionTier: '4K60_444', resolutionLabel: '5K / 4K60 4:4:4 Card Blade w/ Multiview',
    transports: ['HDMI', 'USB-C', 'AVoIP_1G'], usbKvm: ['USB_HOST_SWITCH', 'USB_3'],
    audioProtocols: ['Dante', 'AES67'], physicalAudio: [],
    audioSummary: 'Dante / AES67 Network Audio Encode & Decode',
    control: ['CEC'], formFactor: '3RU_PLUS', rackUnits: 3, formLabel: 'DMF-CI-8 Card Chassis Blade',
    power: ['INTERNAL_AC'], powerLabel: 'Chassis Powered (DMF-CI-8)',
    specialties: { avoipRole: 'Transceiver', avoipBandwidth: '1GbE' },
    summary: 'High-density rack card version of DM-NVX-384 supporting 5K/4K60 4:4:4 encoding/decoding, 6-stream Multiview, and Dante/AES67.'
  },
  {
    id: 'cre-34', manufacturer: 'Crestron', model: 'DM-NVX-385C', category: 'AVoIP',
    hdmiIn: 2, hdmiOut: 1, resolutionTier: '4K60_444', resolutionLabel: '5K / 4K60 4:4:4 Card Blade w/ Downmixing',
    transports: ['HDMI', 'USB-C', 'AVoIP_1G'], usbKvm: ['USB_HOST_SWITCH', 'USB_3'],
    audioProtocols: ['Dante', 'AES67'], physicalAudio: [],
    audioSummary: '7.1 Surround Downmixing + Dante / AES67',
    control: ['CEC'], formFactor: '3RU_PLUS', rackUnits: 3, formLabel: 'DMF-CI-8 Card Chassis Blade',
    power: ['INTERNAL_AC'], powerLabel: 'Chassis Powered (DMF-CI-8)',
    specialties: { avoipRole: 'Transceiver', avoipBandwidth: '1GbE' },
    summary: 'Card-based 5K/4K60 4:4:4 DM NVX encoder/decoder with 7.1 surround downmixing, 6-stream Multiview, and Dante/AES67 audio.'
  },
  {
    id: 'cre-35', manufacturer: 'Crestron', model: 'DM-NVX-370', category: 'AVoIP',
    hdmiIn: 1, hdmiOut: 1, resolutionTier: '4K60_444', resolutionLabel: '4K/60 4:4:4 2x1 HDMI + USB-C Transceiver w/ eARC',
    transports: ['HDMI', 'USB-C', 'AVoIP_1G'], usbKvm: ['USB_HOST_SWITCH', 'USB_C_PD'],
    audioProtocols: ['Dante', 'AES67'], physicalAudio: ['ANALOG_4PLUS'],
    audioSummary: 'HDMI eARC / ARC + Dante / AES67 + Analog Line Out',
    control: ['RS232', 'IR', 'CEC'], formFactor: 'HALF_RACK', rackUnits: 1, formLabel: '1RU Half-Rack / Surface',
    power: ['POE_PLUS_PLUS', 'INTERNAL_AC'], powerLabel: 'PoE++ (802.3bt) or 24V DC',
    specialties: { avoipRole: 'Transceiver', avoipBandwidth: '1GbE' },
    summary: '4K60 4:4:4 DM NVX encoder/decoder with 1x HDMI + 1x USB-C inputs, HDMI eARC audio return, USB 2.0 KVM, and Dante/AES67.'
  },
  {
    id: 'cre-36', manufacturer: 'Crestron', model: 'DM-NVX-371', category: 'AVoIP',
    hdmiIn: 1, hdmiOut: 1, resolutionTier: '4K60_444', resolutionLabel: '4K/60 4:4:4 HDMI + USB-C Transceiver w/ Downmixing',
    transports: ['HDMI', 'USB-C', 'AVoIP_1G'], usbKvm: ['USB_HOST_SWITCH', 'USB_C_PD'],
    audioProtocols: ['Dante', 'AES67'], physicalAudio: ['ANALOG_4PLUS'],
    audioSummary: '7.1 Surround Downmixing + HDMI eARC + Dante / AES67',
    control: ['RS232', 'IR', 'CEC'], formFactor: 'HALF_RACK', rackUnits: 1, formLabel: '1RU Half-Rack / Surface',
    power: ['POE_PLUS_PLUS', 'INTERNAL_AC'], powerLabel: 'PoE++ (802.3bt) or 24V DC',
    specialties: { avoipRole: 'Transceiver', avoipBandwidth: '1GbE' },
    summary: '4K60 4:4:4 DM NVX transceiver adding 7.1 surround downmixing to HDMI + USB-C switching, HDMI eARC, and Dante/AES67 audio.'
  },
  {
    id: 'cre-37', manufacturer: 'Crestron', model: 'DM-NVX-370C', category: 'AVoIP',
    hdmiIn: 1, hdmiOut: 1, resolutionTier: '4K60_444', resolutionLabel: '4K/60 4:4:4 Card Blade w/ USB-C & eARC',
    transports: ['HDMI', 'USB-C', 'AVoIP_1G'], usbKvm: ['USB_HOST_SWITCH'],
    audioProtocols: ['Dante', 'AES67'], physicalAudio: [],
    audioSummary: 'HDMI eARC + Dante / AES67 Audio',
    control: ['CEC'], formFactor: '3RU_PLUS', rackUnits: 3, formLabel: 'DMF-CI-8 Card Chassis Blade',
    power: ['INTERNAL_AC'], powerLabel: 'Chassis Powered (DMF-CI-8)',
    specialties: { avoipRole: 'Transceiver', avoipBandwidth: '1GbE' },
    summary: 'Rack card blade version of DM-NVX-370 featuring HDMI + USB-C inputs, eARC audio return, and Dante/AES67 networking.'
  },
  {
    id: 'cre-38', manufacturer: 'Crestron', model: 'DM-NVX-371C', category: 'AVoIP',
    hdmiIn: 1, hdmiOut: 1, resolutionTier: '4K60_444', resolutionLabel: '4K/60 4:4:4 Card Blade w/ Downmixing',
    transports: ['HDMI', 'USB-C', 'AVoIP_1G'], usbKvm: ['USB_HOST_SWITCH'],
    audioProtocols: ['Dante', 'AES67'], physicalAudio: [],
    audioSummary: '7.1 Downmixing + HDMI eARC + Dante / AES67',
    control: ['CEC'], formFactor: '3RU_PLUS', rackUnits: 3, formLabel: 'DMF-CI-8 Card Chassis Blade',
    power: ['INTERNAL_AC'], powerLabel: 'Chassis Powered (DMF-CI-8)',
    specialties: { avoipRole: 'Transceiver', avoipBandwidth: '1GbE' },
    summary: 'Rack card blade version of DM-NVX-371 with 7.1 surround downmixing, HDMI + USB-C inputs, and Dante/AES67.'
  },
  {
    id: 'cre-39', manufacturer: 'Crestron', model: 'DM-NVX-360', category: 'AVoIP',
    hdmiIn: 2, hdmiOut: 1, resolutionTier: '4K60_444', resolutionLabel: '4K/60 4:4:4 HDR10 1GbE Transceiver',
    transports: ['HDMI', 'AVoIP_1G'], usbKvm: ['USB_HOST_SWITCH'],
    audioProtocols: ['AES67'], physicalAudio: ['ANALOG_4PLUS'],
    audioSummary: 'AES67 Network Audio + Stereo Analog Breakaway',
    control: ['RS232', 'IR', 'CEC'], formFactor: 'HALF_RACK', rackUnits: 1, formLabel: '1RU Half-Rack / Surface',
    power: ['POE'], powerLabel: 'PoE+ (802.3at) or 24V DC',
    specialties: { avoipRole: 'Transceiver', avoipBandwidth: '1GbE' },
    summary: '4K60 4:4:4 HDR DM NVX encoder/decoder with 2x HDMI inputs, 1x HDMI output, USB 2.0 KVM routing, and AES67 audio.'
  },
  {
    id: 'cre-40', manufacturer: 'Crestron', model: 'DM-NVX-360C', category: 'AVoIP',
    hdmiIn: 2, hdmiOut: 1, resolutionTier: '4K60_444', resolutionLabel: '4K/60 4:4:4 HDR10 Card Blade',
    transports: ['HDMI', 'AVoIP_1G'], usbKvm: [],
    audioProtocols: ['AES67'], physicalAudio: [],
    audioSummary: 'AES67 Network Audio Encode & Decode',
    control: ['CEC'], formFactor: '3RU_PLUS', rackUnits: 3, formLabel: 'DMF-CI-8 Card Chassis Blade',
    power: ['INTERNAL_AC'], powerLabel: 'Chassis Powered (DMF-CI-8)',
    specialties: { avoipRole: 'Transceiver', avoipBandwidth: '1GbE' },
    summary: 'Card-based 4K60 4:4:4 HDR DM NVX encoder/decoder with 2x HDMI inputs, 1x HDMI output, and AES67 audio.'
  },
  {
    id: 'cre-41', manufacturer: 'Crestron', model: 'DM-NVX-363C', category: 'AVoIP',
    hdmiIn: 2, hdmiOut: 1, resolutionTier: '4K60_444', resolutionLabel: '4K/60 4:4:4 Card Blade w/ Dante & Downmixing',
    transports: ['HDMI', 'AVoIP_1G'], usbKvm: [],
    audioProtocols: ['Dante', 'AES67'], physicalAudio: [],
    audioSummary: '8-Ch Dante / AES67 + 7.1 Surround Downmixing',
    control: ['CEC'], formFactor: '3RU_PLUS', rackUnits: 3, formLabel: 'DMF-CI-8 Card Chassis Blade',
    power: ['INTERNAL_AC'], powerLabel: 'Chassis Powered (DMF-CI-8)',
    specialties: { avoipRole: 'Transceiver', avoipBandwidth: '1GbE' },
    summary: 'Card-based DM-NVX-363 transceiver for DMF-CI-8 chassis featuring 7.1 surround downmixing and 8-channel Dante/AES67 audio.'
  },
  {
    id: 'cre-42', manufacturer: 'Crestron', model: 'DM-NVX-D30', category: 'AVoIP',
    hdmiIn: 0, hdmiOut: 1, resolutionTier: '4K60_444', resolutionLabel: '4K/60 4:4:4 HDR10 1GbE Decoder',
    transports: ['HDMI', 'AVoIP_1G'], usbKvm: [],
    audioProtocols: ['AES67'], physicalAudio: ['ANALOG_4PLUS'],
    audioSummary: 'AES67 Receive + Analog Stereo Line Out',
    control: ['CEC'], formFactor: 'SURFACE', rackUnits: 0, formLabel: 'Compact Surface / Behind-Display',
    power: ['POE'], powerLabel: 'PoE (802.3af)',
    specialties: { avoipRole: 'Decoder', avoipBandwidth: '1GbE' },
    summary: 'Compact, fanless 4K60 4:4:4 HDR DM NVX decoder with HDMI output, analog stereo de-embedding, and AES67 audio.'
  },
  {
    id: 'cre-43', manufacturer: 'Crestron', model: 'DM-NVX-D30C', category: 'AVoIP',
    hdmiIn: 0, hdmiOut: 1, resolutionTier: '4K60_444', resolutionLabel: '4K/60 4:4:4 HDR10 Decoder Card Blade',
    transports: ['HDMI', 'AVoIP_1G'], usbKvm: [],
    audioProtocols: ['AES67'], physicalAudio: [],
    audioSummary: 'AES67 Receive + HDMI Embedded Output',
    control: ['CEC'], formFactor: '3RU_PLUS', rackUnits: 3, formLabel: 'DMF-CI-8 Card Chassis Blade',
    power: ['INTERNAL_AC'], powerLabel: 'Chassis Powered (DMF-CI-8)',
    specialties: { avoipRole: 'Decoder', avoipBandwidth: '1GbE' },
    summary: 'High-density card-based 4K60 4:4:4 HDR DM NVX decoder for DMF-CI-8 card frames.'
  },
  {
    id: 'cre-44', manufacturer: 'Crestron', model: 'DM-NVX-E30C', category: 'AVoIP',
    hdmiIn: 1, hdmiOut: 1, resolutionTier: '4K60_444', resolutionLabel: '4K/60 4:4:4 HDR10 Encoder Card Blade',
    transports: ['HDMI', 'AVoIP_1G'], usbKvm: [],
    audioProtocols: ['AES67'], physicalAudio: [],
    audioSummary: 'AES67 Audio Stream + HDMI Loop-Out',
    control: ['CEC'], formFactor: '3RU_PLUS', rackUnits: 3, formLabel: 'DMF-CI-8 Card Chassis Blade',
    power: ['INTERNAL_AC'], powerLabel: 'Chassis Powered (DMF-CI-8)',
    specialties: { avoipRole: 'Encoder', avoipBandwidth: '1GbE' },
    summary: 'High-density card-based 4K60 4:4:4 HDR DM NVX encoder with HDMI pass-through and AES67 audio streaming.'
  },
  {
    id: 'cre-45', manufacturer: 'Crestron', model: 'DM-NVX-E760', category: 'AVoIP',
    hdmiIn: 0, hdmiOut: 0, resolutionTier: '4K60_444', resolutionLabel: '4K/60 4:4:4 DM 8G+ to DM NVX Bridge Encoder',
    transports: ['HDBaseT', 'AVoIP_1G'], usbKvm: ['USB_HOST_SWITCH'],
    audioProtocols: ['AES67'], physicalAudio: [],
    audioSummary: 'Bridges DM 8G+ / HDBaseT Transmitter Audio & Video to NVX + AES67',
    control: ['RS232', 'IR', 'CEC'], formFactor: 'SURFACE', rackUnits: 0, formLabel: 'Compact Surface / Under-Table',
    power: ['POE'], powerLabel: 'PoE+ (802.3at) — Powers Remote DM TX',
    specialties: { avoipRole: 'Encoder', avoipBandwidth: '1GbE' },
    summary: '4K60 4:4:4 DM NVX encoder with a DM 8G+/HDBaseT input to bridge existing DigitalMedia wallplates and transmitters onto an NVX network.'
  },
  {
    id: 'cre-46', manufacturer: 'Crestron', model: 'DM-NVX-E760C', category: 'AVoIP',
    hdmiIn: 0, hdmiOut: 0, resolutionTier: '4K60_444', resolutionLabel: '4K/60 4:4:4 DM 8G+ to NVX Card Blade',
    transports: ['HDBaseT', 'AVoIP_1G'], usbKvm: [],
    audioProtocols: ['AES67'], physicalAudio: [],
    audioSummary: 'Bridges DM 8G+ / HDBaseT Audio & Video to NVX + AES67',
    control: ['CEC'], formFactor: '3RU_PLUS', rackUnits: 3, formLabel: 'DMF-CI-8 Card Chassis Blade',
    power: ['INTERNAL_AC'], powerLabel: 'Chassis Powered (DMF-CI-8)',
    specialties: { avoipRole: 'Encoder', avoipBandwidth: '1GbE' },
    summary: 'Card-based DM-NVX-E760 encoder for DMF-CI-8 chassis bridging DM 8G+/HDBaseT transmitters directly into DM NVX.'
  },
  {
    id: 'cre-47', manufacturer: 'Crestron', model: 'DM-NVX-E20', category: 'AVoIP',
    hdmiIn: 1, hdmiOut: 0, resolutionTier: '4K60_420', resolutionLabel: '4K/60 4:2:0 Compact 1GbE Encoder',
    transports: ['HDMI', 'AVoIP_1G'], usbKvm: [],
    audioProtocols: ['AES67'], physicalAudio: [],
    audioSummary: 'HDMI Embedded + AES67 Audio Stream',
    control: ['CEC'], formFactor: 'SURFACE', rackUnits: 0, formLabel: 'Ultra-Compact Surface Box',
    power: ['POE'], powerLabel: 'PoE (802.3af)',
    specialties: { avoipRole: 'Encoder', avoipBandwidth: '1GbE' },
    summary: 'Streamlined 4K60 4:2:0 DM NVX encoder delivering low-latency AV-over-IP video and AES67 audio over standard 1GbE PoE.'
  },
  {
    id: 'cre-48', manufacturer: 'Crestron', model: 'DM-NVX-D20', category: 'AVoIP',
    hdmiIn: 0, hdmiOut: 1, resolutionTier: '4K60_420', resolutionLabel: '4K/60 4:2:0 Compact 1GbE Decoder',
    transports: ['HDMI', 'AVoIP_1G'], usbKvm: [],
    audioProtocols: ['AES67'], physicalAudio: [],
    audioSummary: 'AES67 Receive + HDMI Embedded Output',
    control: ['CEC'], formFactor: 'SURFACE', rackUnits: 0, formLabel: 'Ultra-Compact Behind-Display Box',
    power: ['POE'], powerLabel: 'PoE (802.3af)',
    specialties: { avoipRole: 'Decoder', avoipBandwidth: '1GbE' },
    summary: 'Compact PoE-powered 4K60 4:2:0 DM NVX decoder designed for behind-display mounting with CEC display control and AES67 audio.'
  },
  {
    id: 'cre-49', manufacturer: 'Crestron', model: 'DM-XIO-DIR-80', category: 'Control Processors',
    hdmiIn: 0, hdmiOut: 0, resolutionTier: '1080P60', resolutionLabel: 'DM NVX Director Virtual Matrix Appliance (80 Endpoints)',
    transports: ['AVoIP_1G'], usbKvm: [],
    audioProtocols: [], physicalAudio: [],
    audioSummary: 'Centralized Routing & Management for up to 80 DM NVX Endpoints',
    control: ['CONTROL_SUBNET'], formFactor: '1RU', rackUnits: 1, formLabel: '1RU Full Rack',
    power: ['INTERNAL_AC'], powerLabel: 'Internal 100-240V AC',
    specialties: { serialPorts: 0, relayPorts: 0, controlSubnet: true },
    summary: '1RU hardware network appliance that simplifies configuration, signal routing, and diagnostics for up to 80 DM NVX endpoints.'
  },
  {
    id: 'cre-50', manufacturer: 'Crestron', model: 'DM-XIO-DIR-160', category: 'Control Processors',
    hdmiIn: 0, hdmiOut: 0, resolutionTier: '1080P60', resolutionLabel: 'DM NVX Director Virtual Matrix Appliance (160 Endpoints)',
    transports: ['AVoIP_1G'], usbKvm: [],
    audioProtocols: [], physicalAudio: [],
    audioSummary: 'Centralized Routing & Management for up to 160 DM NVX Endpoints',
    control: ['CONTROL_SUBNET'], formFactor: '1RU', rackUnits: 1, formLabel: '1RU Full Rack',
    power: ['INTERNAL_AC'], powerLabel: 'Internal 100-240V AC',
    specialties: { serialPorts: 0, relayPorts: 0, controlSubnet: true },
    summary: '1RU enterprise DM NVX Director appliance providing virtual matrix switching and domain management for up to 160 NVX endpoints.'
  },
  {
    id: 'cre-51', manufacturer: 'Crestron', model: 'DM-XIO-DIR-ENT', category: 'Control Processors',
    hdmiIn: 0, hdmiOut: 0, resolutionTier: '1080P60', resolutionLabel: 'Enterprise DM NVX Director (1,000+ Endpoints)',
    transports: ['AVoIP_1G'], usbKvm: [],
    audioProtocols: [], physicalAudio: [],
    audioSummary: 'Enterprise Multi-Domain Matrix Management for 1,000+ NVX Endpoints',
    control: ['CONTROL_SUBNET'], formFactor: '1RU', rackUnits: 1, formLabel: '1RU Server Chassis',
    power: ['INTERNAL_AC', 'REDUNDANT_PSU'], powerLabel: 'Dual Redundant Hot-Swap AC PSU',
    specialties: { serialPorts: 0, relayPorts: 0, controlSubnet: true },
    summary: 'Enterprise 1RU DM NVX Director server appliance with redundant power supplies for managing 1,000+ AV-over-IP endpoints across campuses.'
  },
  {
    id: 'cre-52', manufacturer: 'Crestron', model: 'DM-NAX-4ZSP', category: 'DSPs',
    hdmiIn: 0, hdmiOut: 0, resolutionTier: '1080P60', resolutionLabel: '4-Zone AoIP Streaming Preamplifier & DSP',
    transports: [], usbKvm: [], audioProtocols: ['Dante', 'AES67'],
    physicalAudio: ['ANALOG_8PLUS'],
    audioSummary: '4x Stereo Line In, 4x Stereo Preamp Line Out, 4x Digital Spdif, Dante / AES67 + DSP',
    control: ['GPIO'], formFactor: '1RU', rackUnits: 1, formLabel: '1RU Full Rack',
    power: ['INTERNAL_AC'], powerLabel: 'Internal 100-240V AC',
    specialties: { aecChannels: 0, danteChannels: 16 },
    summary: '1RU 4-zone DM NAX Audio-over-IP streaming preamplifier with onboard DSP, 4 analog/digital inputs, 4 preamp outputs, and Dante/AES67.'
  },
  {
    id: 'cre-53', manufacturer: 'Crestron', model: 'DM-NAX-AP-100', category: 'DSPs',
    hdmiIn: 0, hdmiOut: 0, resolutionTier: '1080P60', resolutionLabel: 'Intelligent Audio Conferencing Processor & AoIP Hub',
    transports: [], usbKvm: ['USB_AUDIO'], audioProtocols: ['Dante', 'AES67', 'USB_Audio'],
    physicalAudio: ['AEC', 'ANALOG_4PLUS'],
    audioSummary: 'PoE+ Conferencing DSP w/ AEC + USB-C Soft-Codec Audio + DM NAX / AES67',
    control: [], formFactor: 'SURFACE', rackUnits: 0, formLabel: 'Compact Under-Table / Behind-Display',
    power: ['POE'], powerLabel: 'PoE+ (802.3at)',
    specialties: { aecChannels: 8, danteChannels: 16 },
    summary: 'PoE+ powered DM NAX Intelligent Audio conferencing processor bridging networked mics, loudspeakers, and USB-C soft-codecs with built-in AEC.'
  },
  {
    id: 'cre-54', manufacturer: 'Crestron', model: 'DM-NAX-AUD-IO', category: 'DSPs',
    hdmiIn: 0, hdmiOut: 0, resolutionTier: '1080P60', resolutionLabel: 'PoE Stereo Analog Audio-over-IP Converter',
    transports: [], usbKvm: [], audioProtocols: ['Dante', 'AES67'],
    physicalAudio: ['ANALOG_4PLUS'],
    audioSummary: '2x2 Balanced/Unbalanced Line-Level Analog In/Out to Dante / AES67 / DM NAX',
    control: [], formFactor: 'SURFACE', rackUnits: 0, formLabel: 'Compact Surface / Rack Shelf',
    power: ['POE'], powerLabel: 'PoE (802.3af)',
    specialties: { aecChannels: 0, danteChannels: 2 },
    summary: 'Compact PoE Audio-over-IP edge interface converting 2-channel balanced/unbalanced analog line audio to and from Dante/AES67/DM NAX.'
  },
  {
    id: 'cre-55', manufacturer: 'Crestron', model: 'DM-NAX-AUD-USB', category: 'DSPs',
    hdmiIn: 0, hdmiOut: 0, resolutionTier: '1080P60', resolutionLabel: 'PoE USB-C Audio-over-IP Converter',
    transports: [], usbKvm: ['USB_AUDIO'], audioProtocols: ['Dante', 'AES67', 'USB_Audio'],
    physicalAudio: [],
    audioSummary: 'Bidirectional 2x2 USB-C Audio Bridge to Dante / AES67 / DM NAX',
    control: [], formFactor: 'SURFACE', rackUnits: 0, formLabel: 'Compact Surface / Under-Table',
    power: ['POE'], powerLabel: 'PoE (802.3af)',
    specialties: { aecChannels: 0, danteChannels: 2 },
    summary: 'PoE-powered USB-C to Audio-over-IP interface connecting any PC or Mac directly into a Dante, AES67, or DM NAX audio network.'
  },
  {
    id: 'cre-56', manufacturer: 'Crestron', model: 'HD-PS622', category: 'Matrix Switchers',
    hdmiIn: 4, hdmiOut: 2, resolutionTier: '4K60_444', resolutionLabel: '6x2 4K/60 4:4:4 Scaling Presentation Switcher',
    transports: ['HDMI', 'USB-C', 'HDBaseT'], usbKvm: ['USB_HOST_SWITCH'],
    audioProtocols: [], physicalAudio: ['ANALOG_4PLUS'],
    audioSummary: '2x Stereo Balanced Analog Line Out + Audio De-embedding & Breakaway',
    control: ['RS232', 'RELAY', 'IR', 'GPIO', 'CEC'], formFactor: '1RU', rackUnits: 1, formLabel: '1RU Full Rack',
    power: ['INTERNAL_AC'], powerLabel: 'Internal 100-240V AC (PoE DM Lite)',
    specialties: { seamless: true, multiview: false, hdcp23: true },
    summary: '6x2 4K60 4:4:4 HDR scaling presentation switcher with 4x HDMI + 2x USB-C inputs, 2x HDMI + DM Lite outputs, and onboard room control ports.'
  },
  {
    id: 'cre-57', manufacturer: 'Crestron', model: 'HD-PS621', category: 'Matrix Switchers',
    hdmiIn: 4, hdmiOut: 1, resolutionTier: '4K60_444', resolutionLabel: '6x1 4K/60 4:4:4 Scaling Presentation Switcher',
    transports: ['HDMI', 'USB-C', 'HDBaseT'], usbKvm: ['USB_HOST_SWITCH'],
    audioProtocols: [], physicalAudio: ['ANALOG_4PLUS'],
    audioSummary: 'Balanced Stereo Analog Line Out + HDMI Audio De-embedding',
    control: ['RS232', 'RELAY', 'IR', 'GPIO', 'CEC'], formFactor: '1RU', rackUnits: 1, formLabel: '1RU Full Rack',
    power: ['INTERNAL_AC'], powerLabel: 'Internal 100-240V AC',
    specialties: { seamless: true, multiview: false, hdcp23: true },
    summary: '6x1 4K60 4:4:4 HDR scaling presentation switcher featuring 4x HDMI + 2x USB-C inputs, mirrored HDMI & DM Lite outputs, and RS-232/IR/relays.'
  },
  {
    id: 'cre-58', manufacturer: 'Crestron', model: 'HD-PS402', category: 'Matrix Switchers',
    hdmiIn: 4, hdmiOut: 2, resolutionTier: '4K60_444', resolutionLabel: '4x2 4K/60 4:4:4 Scaling Presentation Switcher',
    transports: ['HDMI', 'HDBaseT'], usbKvm: [],
    audioProtocols: [], physicalAudio: ['ANALOG_4PLUS'],
    audioSummary: '2x Stereo Balanced Analog Line Out + Independent Audio Routing',
    control: ['RS232', 'RELAY', 'IR', 'GPIO', 'CEC'], formFactor: '1RU', rackUnits: 1, formLabel: '1RU Full Rack',
    power: ['INTERNAL_AC'], powerLabel: 'Internal 100-240V AC',
    specialties: { seamless: true, multiview: false, hdcp23: true },
    summary: '4x2 4K60 4:4:4 scaling presentation matrix switcher with dual independent 4K scalers, HDMI + DM Lite outputs, and built-in room control.'
  },
  {
    id: 'cre-59', manufacturer: 'Crestron', model: 'HD-PS401', category: 'Matrix Switchers',
    hdmiIn: 4, hdmiOut: 1, resolutionTier: '4K60_444', resolutionLabel: '4x1 4K/60 4:4:4 Scaling Presentation Switcher',
    transports: ['HDMI', 'HDBaseT'], usbKvm: [],
    audioProtocols: [], physicalAudio: ['ANALOG_4PLUS'],
    audioSummary: 'Stereo Balanced Analog Audio De-embedder',
    control: ['RS232', 'RELAY', 'IR', 'GPIO', 'CEC'], formFactor: '1RU', rackUnits: 1, formLabel: '1RU Full Rack',
    power: ['INTERNAL_AC'], powerLabel: 'Internal 100-240V AC',
    specialties: { seamless: true, multiview: false, hdcp23: true },
    summary: '4x1 4K60 4:4:4 HDR scaling presentation switcher with auto-switching, mirrored HDMI + DM Lite outputs, and onboard control interfaces.'
  },
  {
    id: 'cre-60', manufacturer: 'Crestron', model: 'HD-WP-4K-401-C', category: 'Matrix Switchers',
    hdmiIn: 4, hdmiOut: 1, resolutionTier: '4K60_420', resolutionLabel: '4-Input 4K/60 Multi-Window / Quad-View Processor',
    transports: ['HDMI', 'HDBaseT'], usbKvm: [],
    audioProtocols: [], physicalAudio: ['ANALOG_4PLUS'],
    audioSummary: 'Selectable Window Audio + Stereo Analog Line Out',
    control: ['RS232', 'IR', 'CEC'], formFactor: '1RU', rackUnits: 1, formLabel: '1RU Full Rack',
    power: ['INTERNAL_AC'], powerLabel: 'Internal 100-240V AC',
    specialties: { seamless: true, multiview: true, hdcp23: false },
    summary: '4-input 4K60 multi-window video processor supporting quad-view, side-by-side, PiP, and custom layouts with HDMI and DM 8G+ outputs.'
  },
  {
    id: 'cre-61', manufacturer: 'Crestron', model: 'HD-MD8X8-4KZ-E', category: 'Matrix Switchers',
    hdmiIn: 8, hdmiOut: 8, resolutionTier: '4K60_444', resolutionLabel: '8x8 4K/60 4:4:4 HDR10+ HDMI Matrix Switcher',
    transports: ['HDMI'], usbKvm: [],
    audioProtocols: [], physicalAudio: ['ANALOG_8PLUS'],
    audioSummary: '8x Stereo Balanced/Unbalanced Analog Audio De-embedding',
    control: ['RS232', 'CEC'], formFactor: '1RU', rackUnits: 1, formLabel: '1RU Full Rack',
    power: ['INTERNAL_AC'], powerLabel: 'Internal 100-240V AC',
    specialties: { seamless: false, multiview: false, hdcp23: true },
    summary: 'High-density 1RU 8x8 4K60 4:4:4 HDR10+ and Dolby Vision HDMI matrix switcher with 8 analog audio de-embedding outputs and web UI.'
  },
  {
    id: 'cre-62', manufacturer: 'Crestron', model: 'HD-MD8X4-4KZ-E', category: 'Matrix Switchers',
    hdmiIn: 8, hdmiOut: 4, resolutionTier: '4K60_444', resolutionLabel: '8x4 4K/60 4:4:4 HDR10+ HDMI Matrix Switcher',
    transports: ['HDMI'], usbKvm: [],
    audioProtocols: [], physicalAudio: ['ANALOG_4PLUS'],
    audioSummary: '4x Stereo Analog Audio De-embedding Outputs',
    control: ['RS232', 'CEC'], formFactor: '1RU', rackUnits: 1, formLabel: '1RU Full Rack',
    power: ['INTERNAL_AC'], powerLabel: 'Internal 100-240V AC',
    specialties: { seamless: false, multiview: false, hdcp23: true },
    summary: '1RU 8x4 4K60 4:4:4 HDR10+ HDMI matrix switcher with EDID management, HDCP 2.3 support, and 4 analog stereo audio outputs.'
  },
  {
    id: 'cre-63', manufacturer: 'Crestron', model: 'HD-MD4X1-4KZ-E', category: 'Matrix Switchers',
    hdmiIn: 4, hdmiOut: 1, resolutionTier: '4K60_444', resolutionLabel: '4x1 4K/60 4:4:4 HDR10+ Auto-Switcher',
    transports: ['HDMI'], usbKvm: [],
    audioProtocols: [], physicalAudio: ['ANALOG_4PLUS'],
    audioSummary: 'Stereo Balanced/Unbalanced Analog Audio De-embed',
    control: ['RS232', 'CEC'], formFactor: 'SURFACE', rackUnits: 0, formLabel: 'Compact Under-Table / 1U Half-Rack',
    power: ['POE'], powerLabel: 'PoE (802.3af) or 24V DC',
    specialties: { seamless: false, multiview: false, hdcp23: true },
    summary: 'Compact PoE-powered 4x1 4K60 4:4:4 HDR10+ HDMI auto-switcher with analog audio de-embedding and automatic display CEC control.'
  },
  {
    id: 'cre-64', manufacturer: 'Crestron', model: 'DMPS3-4K-250-C', category: 'Matrix Switchers',
    hdmiIn: 6, hdmiOut: 2, resolutionTier: '4K60_420', resolutionLabel: '7x2 4K/60 Presentation System + DSP & Amp',
    transports: ['HDMI', 'HDBaseT'], usbKvm: [],
    audioProtocols: [], physicalAudio: ['AEC', 'PHANTOM', 'ANALOG_8PLUS', 'HIGH_Z_70V', 'LOW_Z'],
    audioSummary: '6x Mic/Line w/ AEC, 6x4 DSP, Integrated 50W 70V/100V or 2x25W Amp',
    control: ['RS232', 'RELAY', 'IR', 'GPIO', 'CONTROL_SUBNET'], formFactor: '3RU_PLUS', rackUnits: 3, formLabel: '3RU Full Rack',
    power: ['INTERNAL_AC'], powerLabel: 'Internal 100-240V AC',
    specialties: { seamless: true, multiview: false, hdcp23: false },
    summary: 'All-in-one 3-Series 4K DigitalMedia presentation system with 7x2 matrix, dual 4K scalers, 6-channel AEC DSP, 50W amplifier, and control subnet.'
  },
  {
    id: 'cre-65', manufacturer: 'Crestron', model: 'DMPS3-4K-150-C', category: 'Matrix Switchers',
    hdmiIn: 4, hdmiOut: 1, resolutionTier: '4K60_420', resolutionLabel: '10x1 4K/60 Presentation System + DSP',
    transports: ['HDMI', 'HDBaseT'], usbKvm: [],
    audioProtocols: [], physicalAudio: ['PHANTOM', 'ANALOG_8PLUS'],
    audioSummary: 'Mic/Line In (48V Phantom) + 4x Stereo Line In + Built-in Audio DSP',
    control: ['RS232', 'RELAY', 'IR', 'GPIO', 'CONTROL_SUBNET'], formFactor: '1RU', rackUnits: 1, formLabel: '1RU Full Rack',
    power: ['INTERNAL_AC'], powerLabel: 'Internal 100-240V AC',
    specialties: { seamless: true, multiview: false, hdcp23: false },
    summary: 'Compact 1RU 3-Series 4K presentation switcher integrating 10x1 AV matrixing (HDMI, VGA, DM 8G+), 4K scaler, audio DSP, and control engine.'
  },
  {
    id: 'cre-66', manufacturer: 'Crestron', model: 'DM-MD32X32-CPU3', category: 'Matrix Switchers',
    hdmiIn: 32, hdmiOut: 32, resolutionTier: '4K60_444', resolutionLabel: '32x32 4K/60 4:4:4 Modular Matrix Switcher',
    transports: ['HDMI', 'HDBaseT'], usbKvm: ['USB_HOST_SWITCH'],
    audioProtocols: ['Dante', 'AES67'], physicalAudio: ['ANALOG_8PLUS'],
    audioSummary: '32x32 Modular Audio/Video Matrix w/ Dante / AES67 & Analog Blades',
    control: ['RS232', 'CEC', 'CONTROL_SUBNET'], formFactor: '3RU_PLUS', rackUnits: 7, formLabel: '7RU Enterprise Modular Chassis',
    power: ['INTERNAL_AC', 'REDUNDANT_PSU'], powerLabel: 'Dual Redundant Hot-Swap AC PSU',
    specialties: { seamless: true, multiview: false, hdcp23: true },
    summary: 'Enterprise 32x32 DigitalMedia 4K60 4:4:4 modular matrix switcher with redundant power supplies, USB HID routing, and private network mode.'
  },
  {
    id: 'cre-67', manufacturer: 'Crestron', model: 'DM-MD64X64', category: 'Matrix Switchers',
    hdmiIn: 64, hdmiOut: 64, resolutionTier: '4K60_444', resolutionLabel: '64x64 4K/60 4:4:4 Modular Matrix Switcher',
    transports: ['HDMI', 'HDBaseT'], usbKvm: ['USB_HOST_SWITCH'],
    audioProtocols: ['Dante', 'AES67'], physicalAudio: ['ANALOG_8PLUS'],
    audioSummary: '64x64 Enterprise Modular Audio/Video Matrix Routing',
    control: ['RS232', 'CEC', 'CONTROL_SUBNET'], formFactor: '3RU_PLUS', rackUnits: 14, formLabel: '14RU Campus Core Modular Chassis',
    power: ['INTERNAL_AC', 'REDUNDANT_PSU'], powerLabel: 'Redundant Hot-Swap AC Power Supplies',
    specialties: { seamless: true, multiview: false, hdcp23: true },
    summary: 'Flagship 64x64 DigitalMedia modular matrix switcher engineered for mission-critical command centers, broadcast facilities, and campuses.'
  },
  {
    id: 'cre-68', manufacturer: 'Crestron', model: 'HD-RX-4K-510-C-E', category: 'Matrix Switchers',
    hdmiIn: 2, hdmiOut: 1, resolutionTier: '4K60_444', resolutionLabel: '5x1 4K/60 4:4:4 DM Lite Scaling Receiver',
    transports: ['HDMI', 'USB-C', 'HDBaseT'], usbKvm: ['USB_HOST_SWITCH'],
    audioProtocols: [], physicalAudio: ['ANALOG_4PLUS'],
    audioSummary: 'Balanced Stereo Analog Line Out + Audio De-embedding',
    control: ['RS232', 'RELAY', 'IR', 'GPIO', 'CEC'], formFactor: 'HALF_RACK', rackUnits: 1, formLabel: '1RU Half-Rack / Under-Table',
    power: ['INTERNAL_AC'], powerLabel: 'External 24V DC PSU (Powers DM Lite TX)',
    specialties: { seamless: true, multiview: false, hdcp23: true },
    summary: '5x1 4K60 4:4:4 scaling presentation receiver featuring 2x DM Lite inputs, 2x HDMI, 1x USB-C, USB 2.0 host switching, and onboard room control.'
  },
  {
    id: 'cre-69', manufacturer: 'Crestron', model: 'HD-RX-4K-410-C-E', category: 'Matrix Switchers',
    hdmiIn: 1, hdmiOut: 1, resolutionTier: '4K60_444', resolutionLabel: '4x1 4K/60 4:4:4 DM Lite Scaling Receiver',
    transports: ['HDMI', 'USB-C', 'HDBaseT'], usbKvm: ['USB_HOST_SWITCH'],
    audioProtocols: [], physicalAudio: ['ANALOG_4PLUS'],
    audioSummary: 'Balanced Stereo Analog Line Out + Audio De-embedding',
    control: ['RS232', 'RELAY', 'IR', 'GPIO', 'CEC'], formFactor: 'HALF_RACK', rackUnits: 1, formLabel: '1RU Half-Rack / Under-Table',
    power: ['INTERNAL_AC'], powerLabel: 'External 24V DC PSU (Powers DM Lite TX)',
    specialties: { seamless: true, multiview: false, hdcp23: true },
    summary: '4x1 4K60 4:4:4 scaling presentation receiver with 2x DM Lite, 1x HDMI, and 1x USB-C inputs plus USB KVM and RS-232/IR/relay control.'
  },
  {
    id: 'cre-70', manufacturer: 'Crestron', model: 'HD-RX-4K-210-C-E', category: 'Matrix Switchers',
    hdmiIn: 1, hdmiOut: 1, resolutionTier: '4K60_444', resolutionLabel: '2x1 4K/60 4:4:4 DM Lite Scaling Receiver',
    transports: ['HDMI', 'HDBaseT'], usbKvm: [],
    audioProtocols: [], physicalAudio: ['ANALOG_4PLUS'],
    audioSummary: 'Stereo Balanced Analog Audio De-embedder',
    control: ['RS232', 'RELAY', 'IR', 'GPIO', 'CEC'], formFactor: 'SURFACE', rackUnits: 0, formLabel: 'Compact Under-Table / Behind-Display',
    power: ['INTERNAL_AC'], powerLabel: 'External 24V DC PSU (Powers DM Lite TX)',
    specialties: { seamless: true, multiview: false, hdcp23: true },
    summary: '2x1 4K60 4:4:4 scaling DM Lite + HDMI receiver with integrated .AV Framework room automation, RS-232, IR, relays, and Versiport I/O.'
  },
  {
    id: 'cre-71', manufacturer: 'Crestron', model: 'HD-EXT-USB-2000-C', category: 'Matrix Switchers',
    hdmiIn: 1, hdmiOut: 1, resolutionTier: '4K60_420', resolutionLabel: '4K HDMI & USB 2.0 HDBaseT Extender Kit',
    transports: ['HDMI', 'HDBaseT'], usbKvm: ['USB_HOST_SWITCH'],
    audioProtocols: [], physicalAudio: [],
    audioSummary: 'HDMI Embedded Multi-Channel Audio Pass-Through',
    control: ['RS232', 'IR', 'CEC'], formFactor: 'SURFACE', rackUnits: 0, formLabel: 'Low-Profile TX + RX Pair',
    power: ['INTERNAL_AC'], powerLabel: '24V DC PSU (Power-over-HDBaseT)',
    specialties: { seamless: false, multiview: false, hdcp23: false },
    summary: 'Point-to-point 4K HDMI and USB 2.0 KVM extender system transmitting video, USB peripherals, RS-232, IR, and power up to 330 ft over CATx.'
  },
  {
    id: 'cre-72', manufacturer: 'Crestron', model: 'USB-EXT-3-KIT', category: 'AVoIP',
    hdmiIn: 0, hdmiOut: 0, resolutionTier: '1080P60', resolutionLabel: 'USB 3.2 Gen 1 (5Gbps) CAT6a/7 Extender Kit',
    transports: [], usbKvm: ['USB_HOST_SWITCH', 'USB_3'],
    audioProtocols: [], physicalAudio: [],
    audioSummary: 'Supports Isochronous USB 3.2 Conferencing Cameras & Audio DSPs',
    control: [], formFactor: 'SURFACE', rackUnits: 0, formLabel: 'Compact Local + Remote Extender Pair',
    power: ['INTERNAL_AC'], powerLabel: 'External 24V DC PSU (Powers Remote Unit)',
    specialties: { avoipRole: 'Transceiver', avoipBandwidth: '10GbE' },
    summary: 'High-speed USB 3.2 Gen 1 (5Gbps) point-to-point extender kit over CAT6a/7 engineered for 4K USB conferencing cameras and soft-codec rooms.'
  },
  {
    id: 'cre-73', manufacturer: 'Crestron', model: 'USB-EXT-2-KIT', category: 'AVoIP',
    hdmiIn: 0, hdmiOut: 0, resolutionTier: '1080P60', resolutionLabel: 'USB 2.0 (480Mbps) CAT5e+ Extender Kit',
    transports: [], usbKvm: ['USB_HOST_SWITCH'],
    audioProtocols: [], physicalAudio: [],
    audioSummary: 'Supports USB 2.0 Audio Interfaces, Touchscreens & HID Devices',
    control: [], formFactor: 'SURFACE', rackUnits: 0, formLabel: 'Compact Local + Remote Extender Pair',
    power: ['INTERNAL_AC'], powerLabel: 'External 24V DC PSU (Powers Remote Unit)',
    specialties: { avoipRole: 'Transceiver', avoipBandwidth: '1GbE' },
    summary: 'Point-to-point USB 2.0 (480Mbps) extender kit transmitting USB audio, interactive touch displays, and HID devices up to 330 ft over CAT5e+.'
  },
  {
    id: 'cre-74', manufacturer: 'Crestron', model: 'DM-NUX-L2', category: 'AVoIP',
    hdmiIn: 0, hdmiOut: 0, resolutionTier: '1080P60', resolutionLabel: 'DM NUX USB 2.0 over Ethernet Local Host Endpoint',
    transports: ['AVoIP_1G'], usbKvm: ['USB_HOST_SWITCH'],
    audioProtocols: [], physicalAudio: [],
    audioSummary: 'Routes USB Audio / Camera Peripherals over 1GbE LAN',
    control: [], formFactor: 'SURFACE', rackUnits: 0, formLabel: 'Compact Surface / Under-Table',
    power: ['POE'], powerLabel: 'PoE (802.3af) or 24V DC',
    specialties: { avoipRole: 'Encoder', avoipBandwidth: '1GbE' },
    summary: 'Networked USB 2.0 over Ethernet local host endpoint enabling matrix-routed USB switching across 1GbE LANs and DM NVX systems.'
  },
  {
    id: 'cre-75', manufacturer: 'Crestron', model: 'DM-NUX-R2', category: 'AVoIP',
    hdmiIn: 0, hdmiOut: 0, resolutionTier: '1080P60', resolutionLabel: 'DM NUX USB 2.0 over Ethernet Remote Device Hub',
    transports: ['AVoIP_1G'], usbKvm: ['USB_HOST_SWITCH'],
    audioProtocols: [], physicalAudio: [],
    audioSummary: '4-Port USB 2.0 Device Hub for Cameras, Mics & Touch Panels',
    control: [], formFactor: 'SURFACE', rackUnits: 0, formLabel: 'Compact Surface / Behind-Display',
    power: ['POE', 'INTERNAL_AC'], powerLabel: 'PoE+ (802.3at) or 24V DC',
    specialties: { avoipRole: 'Decoder', avoipBandwidth: '1GbE' },
    summary: 'Networked 4-port USB 2.0 over Ethernet remote device endpoint connecting room cameras, USB DSPs, and touchscreens to any DM-NUX-L2 or NVX host.'
  },
  {
    id: 'cre-76', manufacturer: 'Crestron', model: 'DM-TX-4KZ-302-C', category: 'Matrix Switchers',
    hdmiIn: 2, hdmiOut: 1, resolutionTier: '4K60_444', resolutionLabel: '4K/60 4:4:4 HDR DM 8G+ 3x1 Transmitter',
    transports: ['HDMI', 'DisplayPort', 'HDBaseT'], usbKvm: ['USB_HOST_SWITCH'],
    audioProtocols: [], physicalAudio: ['ANALOG_4PLUS'],
    audioSummary: 'Stereo Analog Audio Input + Local HDMI Pass-Through + DM 8G+ Output',
    control: ['RS232', 'IR', 'CEC'], formFactor: 'HALF_RACK', rackUnits: 1, formLabel: '1RU Half-Rack / Under-Table',
    power: ['POE', 'INTERNAL_AC'], powerLabel: 'PoDM / HDBaseT PoE or 24V DC',
    specialties: { seamless: false, multiview: false, hdcp23: false },
    summary: '4K60 4:4:4 HDR DigitalMedia 8G+ & HDBaseT transmitter with 2x HDMI + 1x DisplayPort inputs, local HDMI loop-out, USB HID, and RS-232/IR.'
  },
  {
    id: 'cre-77', manufacturer: 'Crestron', model: 'DM-TX-4KZ-202-C', category: 'Matrix Switchers',
    hdmiIn: 2, hdmiOut: 1, resolutionTier: '4K60_444', resolutionLabel: '4K/60 4:4:4 HDR DM 8G+ 2x1 Transmitter',
    transports: ['HDMI', 'HDBaseT'], usbKvm: ['USB_HOST_SWITCH'],
    audioProtocols: [], physicalAudio: ['ANALOG_4PLUS'],
    audioSummary: 'Stereo Analog Audio Input + Local HDMI Output + DM 8G+ Output',
    control: ['RS232', 'IR', 'CEC'], formFactor: 'HALF_RACK', rackUnits: 1, formLabel: '1RU Half-Rack / Under-Table',
    power: ['POE', 'INTERNAL_AC'], powerLabel: 'PoDM / HDBaseT PoE or 24V DC',
    specialties: { seamless: false, multiview: false, hdcp23: false },
    summary: '4K60 4:4:4 HDR DigitalMedia 8G+ & HDBaseT 2x1 auto-switching transmitter with dual HDMI inputs, local HDMI output, and USB HID extension.'
  },
  {
    id: 'cre-78', manufacturer: 'Crestron', model: 'DM-TX-4KZ-100-C-1G', category: 'Matrix Switchers',
    hdmiIn: 1, hdmiOut: 0, resolutionTier: '4K60_444', resolutionLabel: '4K/60 4:4:4 HDR DM 8G+ 1-Gang Wallplate TX',
    transports: ['HDMI', 'HDBaseT'], usbKvm: [],
    audioProtocols: [], physicalAudio: [],
    audioSummary: 'HDMI Embedded Multi-Channel Audio over DM 8G+ / HDBaseT',
    control: ['RS232', 'IR', 'CEC'], formFactor: 'SURFACE', rackUnits: 0, formLabel: '1-Gang Decorator Wallplate',
    power: ['POE', 'INTERNAL_AC'], powerLabel: 'PoDM / HDBaseT PoE or 24V DC',
    specialties: { seamless: false, multiview: false, hdcp23: false },
    summary: 'Single-gang wallplate 4K60 4:4:4 HDR DigitalMedia 8G+ & HDBaseT transmitter featuring HDMI input and bidirectional RS-232/IR/CEC control.'
  },
  {
    id: 'cre-79', manufacturer: 'Crestron', model: 'DM-RMC-4KZ-SCALER-C', category: 'Matrix Switchers',
    hdmiIn: 1, hdmiOut: 1, resolutionTier: '4K60_444', resolutionLabel: '4K/60 4:4:4 HDR DM 8G+ Scaling Receiver & Controller',
    transports: ['HDMI', 'HDBaseT'], usbKvm: [],
    audioProtocols: [], physicalAudio: ['ANALOG_4PLUS'],
    audioSummary: 'Stereo Balanced/Unbalanced Analog Audio De-embedder',
    control: ['RS232', 'RELAY', 'IR', 'CEC'], formFactor: 'SURFACE', rackUnits: 0, formLabel: 'Low-Profile Surface / Behind-Display',
    power: ['POE', 'INTERNAL_AC'], powerLabel: 'PoDM / HDBaseT PoE or 24V DC',
    specialties: { seamless: true, multiview: false, hdcp23: false },
    summary: '4K60 4:4:4 HDR DigitalMedia 8G+ & HDBaseT receiver with built-in 4K scaler, 8x8 video wall processing, local HDMI input, analog audio out, and relays.'
  },
  {
    id: 'cre-80', manufacturer: 'Crestron', model: 'DM-RMC-4KZ-100-C', category: 'Matrix Switchers',
    hdmiIn: 0, hdmiOut: 1, resolutionTier: '4K60_444', resolutionLabel: '4K/60 4:4:4 HDR DM 8G+ Receiver & Room Controller',
    transports: ['HDMI', 'HDBaseT'], usbKvm: [],
    audioProtocols: [], physicalAudio: [],
    audioSummary: 'HDMI Embedded Dolby Atmos / DTS:X / 7.1 LPCM Output',
    control: ['RS232', 'IR', 'CEC'], formFactor: 'SURFACE', rackUnits: 0, formLabel: 'Low-Profile Surface / Behind-Display',
    power: ['POE', 'INTERNAL_AC'], powerLabel: 'PoDM / HDBaseT PoE or 24V DC',
    specialties: { seamless: false, multiview: false, hdcp23: false },
    summary: 'Low-profile 4K60 4:4:4 HDR DigitalMedia 8G+ & HDBaseT receiver and display controller with RS-232, dual IR/Serial, Ethernet LAN, and CEC.'
  },
  {
    id: 'cre-81', manufacturer: 'Crestron', model: 'DM-RMC-4K-100-C-1G', category: 'Matrix Switchers',
    hdmiIn: 0, hdmiOut: 1, resolutionTier: '4K60_420', resolutionLabel: '4K DM 8G+ 1-Gang Wallplate Receiver & Controller',
    transports: ['HDMI', 'HDBaseT'], usbKvm: [],
    audioProtocols: [], physicalAudio: [],
    audioSummary: 'HDMI Embedded Multi-Channel Digital Audio',
    control: ['RS232', 'IR', 'CEC'], formFactor: 'SURFACE', rackUnits: 0, formLabel: '1-Gang Decorator Wallplate',
    power: ['POE', 'INTERNAL_AC'], powerLabel: 'PoDM / HDBaseT PoE or 24V DC',
    specialties: { seamless: false, multiview: false, hdcp23: false },
    summary: 'Single-gang wallplate 4K DigitalMedia 8G+ & HDBaseT receiver providing behind-display HDMI output with RS-232, IR, and CEC display control.'
  },
  {
    id: 'cre-82', manufacturer: 'Crestron', model: 'DMF-TX-4K-SFP', category: 'Matrix Switchers',
    hdmiIn: 2, hdmiOut: 1, resolutionTier: '4K60_420', resolutionLabel: '4K DigitalMedia SFP+ Fiber 2x1 Transmitter',
    transports: ['HDMI', 'AVoIP_10G'], usbKvm: [],
    audioProtocols: [], physicalAudio: ['ANALOG_4PLUS'],
    audioSummary: 'Stereo Balanced Analog Audio Input + Local HDMI Loop-Out',
    control: ['RS232', 'IR', 'CEC'], formFactor: 'SURFACE', rackUnits: 0, formLabel: 'Compact Surface / 1U Shelf',
    power: ['INTERNAL_AC'], powerLabel: 'Universal 100-240V AC PSU',
    specialties: { seamless: false, multiview: false, hdcp23: false },
    summary: 'Uncompressed 4K DigitalMedia SFP+ fiber 2x1 auto-switching transmitter supporting multimode (1,300 ft) or single-mode fiber up to 6.2 miles (10 km).'
  },
  {
    id: 'cre-83', manufacturer: 'Crestron', model: 'DMF-RX-4K-SFP', category: 'Matrix Switchers',
    hdmiIn: 0, hdmiOut: 1, resolutionTier: '4K60_420', resolutionLabel: '4K DigitalMedia SFP+ Fiber Receiver & Controller',
    transports: ['HDMI', 'AVoIP_10G'], usbKvm: [],
    audioProtocols: [], physicalAudio: ['ANALOG_4PLUS'],
    audioSummary: 'Stereo Balanced Analog Audio De-embedder + HDMI Output',
    control: ['RS232', 'IR', 'CEC'], formFactor: 'SURFACE', rackUnits: 0, formLabel: 'Compact Surface / Behind-Display',
    power: ['INTERNAL_AC'], powerLabel: 'Universal 100-240V AC PSU',
    specialties: { seamless: false, multiview: false, hdcp23: false },
    summary: 'Uncompressed 4K DigitalMedia SFP+ fiber receiver supporting multimode or single-mode fiber up to 10 km with Gigabit LAN, RS-232, and IR control.'
  },
  {
    id: 'cre-84', manufacturer: 'Crestron', model: 'DMCF-TX-4K-SFP', category: 'Matrix Switchers',
    hdmiIn: 2, hdmiOut: 1, resolutionTier: '4K60_420', resolutionLabel: '4K DigitalMedia SFP+ Fiber TX Card Blade',
    transports: ['HDMI', 'AVoIP_10G'], usbKvm: [],
    audioProtocols: [], physicalAudio: ['ANALOG_4PLUS'],
    audioSummary: 'Stereo Analog Audio Input + Local HDMI Output',
    control: ['CEC'], formFactor: '3RU_PLUS', rackUnits: 3, formLabel: 'DMF-CI-8 Card Chassis Blade',
    power: ['INTERNAL_AC'], powerLabel: 'Chassis Powered (DMF-CI-8)',
    specialties: { seamless: false, multiview: false, hdcp23: false },
    summary: 'High-density rack card blade version of DMF-TX-4K-SFP for DMF-CI-8 card chassis delivering long-haul 4K fiber extension.'
  },
  {
    id: 'cre-85', manufacturer: 'Crestron', model: 'DMCF-RX-4K-SFP', category: 'Matrix Switchers',
    hdmiIn: 0, hdmiOut: 1, resolutionTier: '4K60_420', resolutionLabel: '4K DigitalMedia SFP+ Fiber RX Card Blade',
    transports: ['HDMI', 'AVoIP_10G'], usbKvm: [],
    audioProtocols: [], physicalAudio: ['ANALOG_4PLUS'],
    audioSummary: 'Stereo Analog Audio De-embedder + HDMI Output',
    control: ['CEC'], formFactor: '3RU_PLUS', rackUnits: 3, formLabel: 'DMF-CI-8 Card Chassis Blade',
    power: ['INTERNAL_AC'], powerLabel: 'Chassis Powered (DMF-CI-8)',
    specialties: { seamless: false, multiview: false, hdcp23: false },
    summary: 'High-density rack card blade version of DMF-RX-4K-SFP for DMF-CI-8 card chassis receiving uncompressed 4K fiber feeds up to 10 km.'
  },
  {
    id: 'cre-86', manufacturer: 'Crestron', model: 'HD-TX-4KZ-101', category: 'Matrix Switchers',
    hdmiIn: 1, hdmiOut: 0, resolutionTier: '4K60_444', resolutionLabel: '4K/60 4:4:4 HDR10+ DM Essentials HDMI Transmitter',
    transports: ['HDMI', 'HDBaseT'], usbKvm: [],
    audioProtocols: [], physicalAudio: [],
    audioSummary: 'HDMI Embedded Dolby Atmos / DTS:X / 7.1 LPCM Pass-Through',
    control: ['CEC'], formFactor: 'SURFACE', rackUnits: 0, formLabel: 'Ultra-Compact Surface Box',
    power: ['INTERNAL_AC'], powerLabel: '24V DC PSU (Bi-Directional Link Power)',
    specialties: { seamless: false, multiview: false, hdcp23: true },
    summary: 'Compact 4K60 4:4:4 HDR10+ and Dolby Vision DM Essentials / DM Lite HDMI transmitter extending 4K video up to 130 ft (40 m) over CATx.'
  },
  {
    id: 'cre-87', manufacturer: 'Crestron', model: 'HD-RX-4KZ-101', category: 'Matrix Switchers',
    hdmiIn: 0, hdmiOut: 1, resolutionTier: '4K60_444', resolutionLabel: '4K/60 4:4:4 HDR10+ DM Essentials HDMI Receiver',
    transports: ['HDMI', 'HDBaseT'], usbKvm: [],
    audioProtocols: [], physicalAudio: [],
    audioSummary: 'HDMI Embedded Dolby Atmos / DTS:X / 7.1 LPCM Output',
    control: ['CEC'], formFactor: 'SURFACE', rackUnits: 0, formLabel: 'Ultra-Compact Behind-Display Box',
    power: ['INTERNAL_AC'], powerLabel: '24V DC PSU (Bi-Directional Link Power)',
    specialties: { seamless: false, multiview: false, hdcp23: true },
    summary: 'Compact 4K60 4:4:4 HDR10+ DM Essentials receiver pairing with HD-TX-4KZ transmitters or HD-PS switchers with single-ended power.'
  },
  {
    id: 'cre-88', manufacturer: 'Crestron', model: 'HD-TXC-4KZ-101', category: 'Matrix Switchers',
    hdmiIn: 1, hdmiOut: 0, resolutionTier: '4K60_444', resolutionLabel: '4K/60 4:4:4 DM Essentials TX w/ RS-232 & IR',
    transports: ['HDMI', 'HDBaseT'], usbKvm: [],
    audioProtocols: [], physicalAudio: [],
    audioSummary: 'HDMI Embedded Multi-Channel Digital Audio',
    control: ['RS232', 'IR', 'CEC'], formFactor: 'SURFACE', rackUnits: 0, formLabel: 'Compact Surface / Under-Table',
    power: ['INTERNAL_AC'], powerLabel: '24V DC PSU (Bi-Directional Link Power)',
    specialties: { seamless: false, multiview: false, hdcp23: true },
    summary: '4K60 4:4:4 HDR10+ DM Essentials HDMI transmitter adding bidirectional RS-232 and IR control pass-through over a single CATx cable.'
  },
  {
    id: 'cre-89', manufacturer: 'Crestron', model: 'HD-RXC-4KZ-101', category: 'Matrix Switchers',
    hdmiIn: 0, hdmiOut: 1, resolutionTier: '4K60_444', resolutionLabel: '4K/60 4:4:4 DM Essentials RX w/ RS-232 & IR',
    transports: ['HDMI', 'HDBaseT'], usbKvm: [],
    audioProtocols: [], physicalAudio: [],
    audioSummary: 'HDMI Embedded Multi-Channel Digital Audio',
    control: ['RS232', 'IR', 'CEC'], formFactor: 'SURFACE', rackUnits: 0, formLabel: 'Compact Behind-Display Box',
    power: ['INTERNAL_AC'], powerLabel: '24V DC PSU (Bi-Directional Link Power)',
    specialties: { seamless: false, multiview: false, hdcp23: true },
    summary: '4K60 4:4:4 HDR10+ DM Essentials receiver featuring bidirectional RS-232 and IR ports for display control over a single CATx run.'
  },
  {
    id: 'cre-90', manufacturer: 'Crestron', model: 'HD-TXU-4KZ-111-E', category: 'Matrix Switchers',
    hdmiIn: 0, hdmiOut: 0, resolutionTier: '4K60_444', resolutionLabel: '4K/60 4:4:4 USB-C DisplayPort, USB 2.0 & Ethernet TX',
    transports: ['USB-C', 'HDBaseT'], usbKvm: ['USB_HOST_SWITCH'],
    audioProtocols: [], physicalAudio: [],
    audioSummary: 'USB-C DP Alt-Mode Audio + USB 2.0 Audio Peripheral Extension',
    control: ['CEC'], formFactor: 'SURFACE', rackUnits: 0, formLabel: 'Compact Under-Table Transmitter',
    power: ['INTERNAL_AC'], powerLabel: '24V DC PSU (Bi-Directional Link Power)',
    specialties: { seamless: false, multiview: false, hdcp23: true },
    summary: '4K60 4:4:4 DM Essentials USB-C DisplayPort Alt-Mode transmitter extending 4K video, USB 2.0 peripherals, and Gigabit Ethernet over CATx.'
  },
  {
    id: 'cre-91', manufacturer: 'Crestron', model: 'HD-TXU-4KZ-211-CHGR', category: 'Matrix Switchers',
    hdmiIn: 1, hdmiOut: 0, resolutionTier: '4K60_444', resolutionLabel: '4K/60 4:4:4 2x1 HDMI + USB-C (60W PD) & USB 2.0 TX',
    transports: ['HDMI', 'USB-C', 'HDBaseT'], usbKvm: ['USB_HOST_SWITCH', 'USB_C_PD'],
    audioProtocols: [], physicalAudio: [],
    audioSummary: 'HDMI / USB-C Digital Audio + USB 2.0 Soft-Codec Peripheral Routing',
    control: ['CEC'], formFactor: 'SURFACE', rackUnits: 0, formLabel: 'Under-Table / Lectern Auto-Switcher TX',
    power: ['INTERNAL_AC'], powerLabel: '24V DC PSU (60W USB-C Laptop Charging)',
    specialties: { seamless: false, multiview: false, hdcp23: true },
    summary: '2x1 auto-switching 4K60 4:4:4 DM Essentials transmitter with HDMI + USB-C (60W PD charging) inputs and USB 2.0 extension for BYOM rooms.'
  },
  {
    id: 'cre-92', manufacturer: 'Crestron', model: 'HD-RXU-4KZ-101-E', category: 'Matrix Switchers',
    hdmiIn: 0, hdmiOut: 1, resolutionTier: '4K60_444', resolutionLabel: '4K/60 4:4:4 DM Essentials RX w/ USB 2.0 & Ethernet',
    transports: ['HDMI', 'HDBaseT'], usbKvm: ['USB_HOST_SWITCH'],
    audioProtocols: [], physicalAudio: [],
    audioSummary: 'HDMI Embedded Audio + 2-Port USB 2.0 Device Hub for Cameras/DSPs',
    control: ['CEC'], formFactor: 'SURFACE', rackUnits: 0, formLabel: 'Compact Behind-Display Receiver',
    power: ['INTERNAL_AC'], powerLabel: '24V DC PSU (Bi-Directional Link Power)',
    specialties: { seamless: false, multiview: false, hdcp23: true },
    summary: '4K60 4:4:4 DM Essentials receiver pairing with HD-TXU-4KZ transmitters to deliver 4K HDMI, 2-port USB 2.0 device hub, and Ethernet pass-through.'
  },
  {
    id: 'cre-93', manufacturer: 'Crestron', model: 'USB-EXT-DM-LOCAL', category: 'AVoIP',
    hdmiIn: 0, hdmiOut: 0, resolutionTier: '1080P60', resolutionLabel: 'USB over Ethernet Local Host Module (DM Routable)',
    transports: ['AVoIP_1G'], usbKvm: ['USB_HOST_SWITCH'],
    audioProtocols: [], physicalAudio: [],
    audioSummary: 'Routes USB Audio / Conferencing Peripherals via DM Matrix or LAN',
    control: [], formFactor: 'SURFACE', rackUnits: 0, formLabel: 'Compact Surface / Rack Shelf Module',
    power: ['INTERNAL_AC'], powerLabel: 'USB Host Bus Powered or 24V DC',
    specialties: { avoipRole: 'Encoder', avoipBandwidth: '1GbE' },
    summary: 'USB 2.0 over Ethernet local host extender module that pairs with USB-EXT-DM-REMOTE and routes dynamically through DM-MD matrix switchers.'
  },
  {
    id: 'cre-94', manufacturer: 'Crestron', model: 'USB-EXT-DM-REMOTE', category: 'AVoIP',
    hdmiIn: 0, hdmiOut: 0, resolutionTier: '1080P60', resolutionLabel: 'USB over Ethernet 4-Port Remote Device Hub',
    transports: ['AVoIP_1G'], usbKvm: ['USB_HOST_SWITCH'],
    audioProtocols: [], physicalAudio: [],
    audioSummary: '4-Port USB 2.0 Device Hub for Cameras, Touchscreens & Audio DSPs',
    control: [], formFactor: 'SURFACE', rackUnits: 0, formLabel: 'Compact Surface / Behind-Display Module',
    power: ['INTERNAL_AC'], powerLabel: 'External 24V DC PSU (2.5A Shared USB Power)',
    specialties: { avoipRole: 'Decoder', avoipBandwidth: '1GbE' },
    summary: '4-port USB 2.0 over Ethernet remote device hub providing 500mA per port for cameras, interactive displays, and audio peripherals across DM/LAN.'
  },
  {
    id: 'cre-95', manufacturer: 'Crestron', model: 'USB-NX2-LOCAL-1G / REMOTE-1G', category: 'AVoIP',
    hdmiIn: 0, hdmiOut: 0, resolutionTier: '1080P60', resolutionLabel: 'USB 2.0 over Ethernet 1-Gang Wallplate Endpoints',
    transports: ['AVoIP_1G'], usbKvm: ['USB_HOST_SWITCH'],
    audioProtocols: [], physicalAudio: [],
    audioSummary: 'Wallplate USB 2.0 Host / Device Extension over 1GbE LAN',
    control: [], formFactor: 'SURFACE', rackUnits: 0, formLabel: '1-Gang Decorator Wallplate',
    power: ['POE'], powerLabel: 'PoE (802.3af)',
    specialties: { avoipRole: 'Transceiver', avoipBandwidth: '1GbE' },
    summary: 'PoE-powered 1-gang wallplate USB 2.0 over Ethernet host and device endpoints enabling clean wall-mounted USB extension across DM and LAN.'
  },

  // ==================== CRESTRON HDMI DISTRIBUTION AMPLIFIERS ====================
  {
    id: 'cre-96', manufacturer: 'Crestron', model: 'HD-DA2-4KZ-E', category: 'Matrix Switchers',
    hdmiIn: 1, hdmiOut: 2, resolutionTier: '4K60_444', resolutionLabel: '1x2 4K/60 4:4:4 HDR HDMI Distribution Amplifier (18Gbps)',
    transports: ['HDMI'], usbKvm: [], audioProtocols: [], physicalAudio: [],
    audioSummary: 'Passes HDMI Embedded High-Bitrate 7.1 Audio (Dolby TrueHD/Atmos, DTS:X, LPCM)',
    control: [], formFactor: 'SURFACE', rackUnits: 0, formLabel: 'Compact Surface / Single Rack-Rail Mount',
    power: ['INTERNAL_AC'], powerLabel: 'External 24V DC Power Pack (100-240V AC Input)',
    specialties: { seamless: false, multiview: false, hdcp23: false },
    summary: '1-input, 2-output HDMI distribution amplifier supporting UHD/DCI 4K60 4:4:4, HDR10, HDCP 2.2/1.4, EDID management, and high-bitrate 7.1 audio. No control system required.'
  },
  {
    id: 'cre-97', manufacturer: 'Crestron', model: 'HD-DA4-4KZ-E', category: 'Matrix Switchers',
    hdmiIn: 1, hdmiOut: 4, resolutionTier: '4K60_444', resolutionLabel: '1x4 4K/60 4:4:4 HDR HDMI Distribution Amplifier (18Gbps)',
    transports: ['HDMI'], usbKvm: [], audioProtocols: [], physicalAudio: [],
    audioSummary: 'Passes HDMI Embedded High-Bitrate 7.1 Audio (Dolby TrueHD/Atmos, DTS:X, LPCM)',
    control: [], formFactor: 'SURFACE', rackUnits: 0, formLabel: 'Compact Surface / Single Rack-Rail Mount',
    power: ['INTERNAL_AC'], powerLabel: 'External 24V DC Power Pack (100-240V AC Input)',
    specialties: { seamless: false, multiview: false, hdcp23: false },
    summary: '1-input, 4-output HDMI distribution amplifier supporting UHD/DCI 4K60 4:4:4, HDR10, HDCP 2.2/1.4, EDID management, and high-bitrate 7.1 audio. No control system required.'
  },
  {
    id: 'cre-98', manufacturer: 'Crestron', model: 'HD-DA8-4KZ-E', category: 'Matrix Switchers',
    hdmiIn: 1, hdmiOut: 8, resolutionTier: '4K60_444', resolutionLabel: '1x8 4K/60 4:4:4 HDR HDMI Distribution Amplifier (18Gbps)',
    transports: ['HDMI'], usbKvm: [], audioProtocols: [], physicalAudio: [],
    audioSummary: 'Passes HDMI Embedded High-Bitrate 7.1 Audio (Dolby TrueHD/Atmos, DTS:X, LPCM)',
    control: [], formFactor: 'SURFACE', rackUnits: 0, formLabel: 'Compact Surface / Single Rack-Rail Mount',
    power: ['INTERNAL_AC'], powerLabel: 'External 24V DC Power Pack (100-240V AC Input)',
    specialties: { seamless: false, multiview: false, hdcp23: false },
    summary: '1-input, 8-output HDMI distribution amplifier supporting UHD/DCI 4K60 4:4:4, HDR10, HDCP 2.2/1.4, EDID management, and high-bitrate 7.1 audio. No control system required.'
  },
  {
    id: 'cre-99', manufacturer: 'Crestron', model: 'HD-DA-2', category: 'Matrix Switchers',
    hdmiIn: 1, hdmiOut: 2, resolutionTier: '1080P60', resolutionLabel: '1x2 HDMI Distribution Amplifier & Audio Converter (Up to 1080p60)',
    transports: ['HDMI'], usbKvm: [], audioProtocols: [], physicalAudio: ['ANALOG_4PLUS'],
    audioSummary: 'HDMI Audio De-Embedding to Analog Stereo / S/PDIF; S/PDIF Audio Embedding Supported',
    control: [], formFactor: 'SURFACE', rackUnits: 0, formLabel: 'Compact Surface / Single Rack-Rail Mount',
    power: ['INTERNAL_AC'], powerLabel: 'External 24V DC Power Pack (100-240V AC Input)',
    specialties: { seamless: false, multiview: false, hdcp23: false },
    summary: 'Legacy/discontinued 1-input, 2-output HDMI splitter and audio converter supporting up to 1080p60, Deep Color, 3D, HDCP/EDID management, analog and S/PDIF audio de-embedding, and S/PDIF audio embedding.'
  },
  {
    id: 'cre-100', manufacturer: 'Crestron', model: 'HD-DA-2-QUAD', category: 'Matrix Switchers',
    hdmiIn: 4, hdmiOut: 8, resolutionTier: '1080P60', resolutionLabel: '4x Independent 1x2 HDMI Distribution Amplifiers (Up to 1080p60)',
    transports: ['HDMI'], usbKvm: [], audioProtocols: [], physicalAudio: [],
    audioSummary: 'Passes HDMI Embedded Multichannel / 7.1 Audio on Four Independent Paths',
    control: [], formFactor: '1RU', rackUnits: 1, formLabel: '1RU Full Rack (19-inch)',
    power: ['INTERNAL_AC'], powerLabel: 'External 24V DC Power Pack or Cresnet 24V DC',
    specialties: { seamless: false, multiview: false, hdcp23: false },
    summary: 'Legacy/discontinued 1RU chassis containing four independent 1-input, 2-output HDMI distribution amplifiers. Supports up to 1080p60/WUXGA, Deep Color, 3D, HDCP, EDID, and multichannel lossless audio; useful for separate source loop-through paths.'
  },

  // ==================== QSC (14 Units) ====================
  {
    id: 'qsc-01', manufacturer: 'QSC', model: 'Core 110f v2', category: 'DSPs',
    hdmiIn: 0, hdmiOut: 0, resolutionTier: '1080P60', resolutionLabel: 'Q-SYS Audio/Video/Control Processor',
    transports: [], usbKvm: ['USB_AUDIO'], audioProtocols: ['Dante', 'AES67', 'QLAN', 'USB_Audio'],
    physicalAudio: ['AEC', 'PHANTOM', 'ANALOG_8PLUS'],
    audioSummary: '8x Mic/Line In, 8x Line Out, 8x Flex In/Out, 16x AEC, 64x64 Q-LAN/AES67, Dante',
    control: ['RS232', 'GPIO'], formFactor: '1RU', rackUnits: 1, formLabel: '1RU Full Rack',
    power: ['INTERNAL_AC'], powerLabel: 'Internal 100-240V AC',
    specialties: { aecChannels: 16, danteChannels: 64 },
    summary: 'Flagship 1RU Q-SYS unified audio, video, and control processor with 24 analog I/O channels, 16 AEC channels, and USB bridging.'
  },
  {
    id: 'qsc-02', manufacturer: 'QSC', model: 'Core Nano', category: 'DSPs',
    hdmiIn: 0, hdmiOut: 0, resolutionTier: '1080P60', resolutionLabel: 'Networked Q-SYS Processor',
    transports: [], usbKvm: ['USB_AUDIO'], audioProtocols: ['Dante', 'AES67', 'QLAN', 'USB_Audio'],
    physicalAudio: ['AEC'],
    audioSummary: '64x64 Network Audio (Q-LAN/AES67/Dante), 8x AEC, USB Audio Bridge',
    control: ['RS232'], formFactor: 'HALF_RACK', rackUnits: 1, formLabel: '1RU Half-Rack',
    power: ['POE', 'INTERNAL_AC'], powerLabel: 'PoE+ (802.3at) or 12V DC',
    specialties: { aecChannels: 8, danteChannels: 64 },
    summary: 'All-network half-rack Q-SYS DSP & control engine with 64x64 network audio channels and USB soft-codec bridging.'
  },
  {
    id: 'qsc-03', manufacturer: 'QSC', model: 'Core 8 Flex', category: 'DSPs',
    hdmiIn: 0, hdmiOut: 0, resolutionTier: '1080P60', resolutionLabel: 'Q-SYS Processor w/ Onboard Flex I/O',
    transports: [], usbKvm: ['USB_AUDIO'], audioProtocols: ['Dante', 'AES67', 'QLAN', 'USB_Audio'],
    physicalAudio: ['AEC', 'PHANTOM', 'ANALOG_8PLUS'],
    audioSummary: '8x Flex Analog In/Out (48V Phantom), 8x AEC, 64x64 Q-LAN/AES67/Dante',
    control: ['RS232', 'GPIO'], formFactor: 'HALF_RACK', rackUnits: 1, formLabel: '1RU Half-Rack',
    power: ['INTERNAL_AC'], powerLabel: 'External 24V DC PSU',
    specialties: { aecChannels: 8, danteChannels: 64 },
    summary: 'Compact half-rack Q-SYS processor combining 8 software-definable analog Flex channels with 64x64 network audio.'
  },
  {
    id: 'qsc-04', manufacturer: 'QSC', model: 'Core 610', category: 'DSPs',
    hdmiIn: 0, hdmiOut: 0, resolutionTier: '1080P60', resolutionLabel: 'Enterprise High-Capacity Q-SYS Core',
    transports: [], usbKvm: [], audioProtocols: ['Dante', 'AES67', 'QLAN'],
    physicalAudio: ['AEC'],
    audioSummary: '256x256 Network Audio Channels (Q-LAN / AES67 / Dante), Scalable AEC',
    control: ['RS232'], formFactor: '1RU', rackUnits: 1, formLabel: '1RU Server Chassis',
    power: ['INTERNAL_AC', 'REDUNDANT_PSU'], powerLabel: 'Dual Redundant Hot-Swap AC PSU',
    specialties: { aecChannels: 32, danteChannels: 256 },
    summary: 'Enterprise-grade 1RU server-class Q-SYS Core delivering 256x256 networked audio channels and redundant power for campuses.'
  },
  {
    id: 'qsc-05', manufacturer: 'QSC', model: 'NV-32-H (Core Capable)', category: 'AVoIP',
    hdmiIn: 3, hdmiOut: 2, resolutionTier: '4K60_444', resolutionLabel: '4K/60 4:4:4 Q-SYS Network Video',
    transports: ['HDMI', 'AVoIP_1G'], usbKvm: ['USB_HOST_SWITCH', 'USB_AUDIO'],
    audioProtocols: ['AES67', 'QLAN', 'USB_Audio'], physicalAudio: ['ANALOG_4PLUS'],
    audioSummary: 'HDMI Audio De-embed/Embed + Q-LAN/AES67 + USB Audio Bridge',
    control: ['RS232', 'CEC'], formFactor: '1RU', rackUnits: 1, formLabel: '1RU Full Rack / Under-Table',
    power: ['POE_PLUS_PLUS', 'INTERNAL_AC'], powerLabel: 'PoE++ (802.3bt) or Internal AC',
    specialties: { avoipRole: 'Transceiver', avoipBandwidth: '1GbE' },
    summary: 'Software-configurable 3x2 HDMI 4K60 4:4:4 Q-SYS network video endpoint that can also run as a standalone Q-SYS Core.'
  },
  {
    id: 'qsc-06', manufacturer: 'QSC', model: 'NV-21-HU', category: 'AVoIP',
    hdmiIn: 2, hdmiOut: 1, resolutionTier: '4K60_444', resolutionLabel: '4K/60 4:4:4 w/ USB-C BYOM',
    transports: ['HDMI', 'USB-C', 'AVoIP_1G'], usbKvm: ['USB_HOST_SWITCH', 'USB_3', 'USB_C_PD'],
    audioProtocols: ['AES67', 'QLAN'], physicalAudio: ['ANALOG_4PLUS'],
    audioSummary: 'Q-LAN / AES67 Audio + Analog Line Out',
    control: ['RS232', 'CEC'], formFactor: 'SURFACE', rackUnits: 0, formLabel: 'Compact Under-Table / Rack',
    power: ['POE_PLUS_PLUS'], powerLabel: 'PoE++ (65W USB-C Charging)',
    specialties: { avoipRole: 'Transceiver', avoipBandwidth: '1GbE' },
    summary: 'Compact Q-SYS AVoIP encoder/decoder featuring HDMI + USB-C (65W PD) inputs and USB 3.0 camera/audio peripheral bridging.'
  },
  {
    id: 'qsc-07', manufacturer: 'QSC', model: 'NC-12x80', category: 'PTZ Cameras',
    hdmiIn: 0, hdmiOut: 1, resolutionTier: '4K60_420', resolutionLabel: '4K/30 UHD Network PTZ Camera',
    transports: ['HDMI', 'SDI', 'AVoIP_1G'], usbKvm: ['USB_3'],
    audioProtocols: ['QLAN'], physicalAudio: [],
    audioSummary: 'Native Q-SYS IP Video & USB 3.0 UVC Output',
    control: ['RS232'], formFactor: 'CEILING_PTZ', rackUnits: 0, formLabel: 'Wall / Ceiling PTZ Mount',
    power: ['POE'], powerLabel: 'PoE+ (802.3at) or 12V DC',
    specialties: { opticalZoom: 12, ndiSupport: false, sdiSupport: true, autoTracking: true },
    summary: '12x optical zoom 80° HFOV Q-SYS native network PTZ camera with simultaneous HDMI, 3G-SDI, USB 3.0, and Q-LAN IP streams.'
  },
  {
    id: 'qsc-08', manufacturer: 'QSC', model: 'NC-20x60', category: 'PTZ Cameras',
    hdmiIn: 0, hdmiOut: 1, resolutionTier: '4K60_420', resolutionLabel: '4K/30 UHD Long-Throw PTZ',
    transports: ['HDMI', 'SDI', 'AVoIP_1G'], usbKvm: ['USB_3'],
    audioProtocols: ['QLAN'], physicalAudio: [],
    audioSummary: 'Native Q-SYS IP Video & USB 3.0 UVC Output',
    control: ['RS232'], formFactor: 'CEILING_PTZ', rackUnits: 0, formLabel: 'Wall / Ceiling PTZ Mount',
    power: ['POE'], powerLabel: 'PoE+ (802.3at) or 12V DC',
    specialties: { opticalZoom: 20, ndiSupport: false, sdiSupport: true, autoTracking: true },
    summary: '20x optical zoom 60° HFOV Q-SYS PTZ camera engineered for large auditoriums, council chambers, and lecture halls.'
  },
  {
    id: 'qsc-09', manufacturer: 'QSC', model: 'CX-Q 4K4', category: 'Amplifiers',
    hdmiIn: 0, hdmiOut: 0, resolutionTier: '1080P60', resolutionLabel: 'Q-SYS Network Amplifier',
    transports: [], usbKvm: [], audioProtocols: ['AES67', 'QLAN'],
    physicalAudio: ['ANALOG_4PLUS', 'HIGH_Z_70V', 'LOW_Z'],
    audioSummary: '4x 1000W (4000W Total FlexAmp) @ 4Ω/8Ω/70V/100V + 4x Mic/Line Inputs',
    control: ['GPIO'], formFactor: '2RU', rackUnits: 2, formLabel: '2RU Full Rack',
    power: ['INTERNAL_AC'], powerLabel: 'Internal Universal PowerLight AC',
    specialties: { ampChannels: 4, ampWattage: 4000, ampTopology: '70V/100V & Low-Z' },
    summary: '4-channel 4000W Q-SYS network amplifier with FlexAmp asymmetric power allocation, 4 local Mic/Line inputs, and GPIO.'
  },
  {
    id: 'qsc-10', manufacturer: 'QSC', model: 'CX-Q 8K8', category: 'Amplifiers',
    hdmiIn: 0, hdmiOut: 0, resolutionTier: '1080P60', resolutionLabel: 'Q-SYS 8-Ch Network Amplifier',
    transports: [], usbKvm: [], audioProtocols: ['AES67', 'QLAN'],
    physicalAudio: ['ANALOG_8PLUS', 'HIGH_Z_70V', 'LOW_Z'],
    audioSummary: '8x 1000W (8000W Total) @ 4Ω/8Ω/70V/100V + 8x Mic/Line Inputs',
    control: ['GPIO'], formFactor: '2RU', rackUnits: 2, formLabel: '2RU Full Rack',
    power: ['INTERNAL_AC'], powerLabel: 'Internal Universal PowerLight AC',
    specialties: { ampChannels: 8, ampWattage: 8000, ampTopology: '70V/100V & Low-Z' },
    summary: 'High-density 8-channel 8000W Q-SYS amplifier with 8 onboard Mic/Line inputs that act as Q-SYS audio I/O endpoints.'
  },
  {
    id: 'qsc-11', manufacturer: 'QSC', model: 'SPA-Q 200', category: 'Amplifiers',
    hdmiIn: 0, hdmiOut: 0, resolutionTier: '1080P60', resolutionLabel: 'Half-Rack Q-SYS Amplifier',
    transports: [], usbKvm: [], audioProtocols: ['AES67', 'QLAN'],
    physicalAudio: ['HIGH_Z_70V', 'LOW_Z'],
    audioSummary: '4x 50W @ 4Ω/8Ω or 2x 100W Bridged @ 70V/100V',
    control: ['GPIO'], formFactor: 'HALF_RACK', rackUnits: 1, formLabel: '1RU Half-Rack',
    power: ['INTERNAL_AC'], powerLabel: 'Internal 100-240V AC',
    specialties: { ampChannels: 4, ampWattage: 200, ampTopology: '70V/100V & Low-Z' },
    summary: 'Convection-cooled half-rack 4-channel Q-SYS network amplifier for boardrooms and small meeting spaces.'
  },

  {
    id: 'qsc-12', manufacturer: 'QSC', model: 'Core 510i', category: 'DSPs',
    hdmiIn: 0, hdmiOut: 0, resolutionTier: '1080P60', resolutionLabel: 'Q-SYS Core w/ Onboard I/O',
    transports: [], usbKvm: ['USB_AUDIO'], audioProtocols: ['Dante', 'AES67', 'QLAN', 'USB_Audio'],
    physicalAudio: ['AEC', 'PHANTOM', 'ANALOG_8PLUS'],
    audioSummary: '8x Mic/Line In, 8x Line Out, 16x AEC, 64x64 Q-LAN/AES67/Dante',
    control: ['RS232', 'GPIO'], formFactor: '1RU', rackUnits: 1, formLabel: '1RU Full Rack',
    power: ['INTERNAL_AC'], powerLabel: 'Internal 100-240V AC',
    specialties: { aecChannels: 16, danteChannels: 64 },
    summary: 'Mid-tier 1RU Q-SYS Core with onboard analog I/O, AEC processing, and Dante/AES67 network audio for medium-sized rooms.'
  },
  {
    id: 'qsc-13', manufacturer: 'QSC', model: 'CX-Q 2K4', category: 'Amplifiers',
    hdmiIn: 0, hdmiOut: 0, resolutionTier: '1080P60', resolutionLabel: 'Q-SYS Network Amplifier',
    transports: [], usbKvm: [], audioProtocols: ['AES67', 'QLAN'],
    physicalAudio: ['ANALOG_4PLUS', 'HIGH_Z_70V', 'LOW_Z'],
    audioSummary: '4x Channels (2000W Total FlexAmp) @ 4Ω/8Ω/70V/100V + Q-LAN/AES67 Network Audio',
    control: ['GPIO'], formFactor: '2RU', rackUnits: 2, formLabel: '2RU Full Rack',
    power: ['INTERNAL_AC'], powerLabel: 'Internal Universal PowerLight AC',
    specialties: { ampChannels: 4, ampWattage: 2000, ampTopology: '70V/100V & Low-Z' },
    summary: '4-channel 2000W Q-SYS network amplifier with FlexAmp power allocation for mid-sized installations and distributed audio.'
  },
  {
    id: 'qsc-14', manufacturer: 'QSC', model: 'NV-21-H', category: 'AVoIP',
    hdmiIn: 2, hdmiOut: 1, resolutionTier: '4K60_444', resolutionLabel: '4K/60 4:4:4 Q-SYS Network Video',
    transports: ['HDMI', 'AVoIP_1G'], usbKvm: ['USB_HOST_SWITCH', 'USB_AUDIO'],
    audioProtocols: ['AES67', 'QLAN', 'USB_Audio'], physicalAudio: ['ANALOG_4PLUS'],
    audioSummary: 'HDMI Audio De-embed/Embed + Q-LAN/AES67 + USB Audio Bridge',
    control: ['RS232', 'CEC'], formFactor: '1RU', rackUnits: 1, formLabel: '1RU Full Rack / Under-Table',
    power: ['POE_PLUS_PLUS', 'INTERNAL_AC'], powerLabel: 'PoE++ (802.3bt) or Internal AC',
    specialties: { avoipRole: 'Transceiver', avoipBandwidth: '1GbE' },
    summary: 'Compact 4K60 4:4:4 Q-SYS AVoIP transceiver with HDMI inputs, USB bridging, and analog line output.'
  },

  // ==================== KRAMER (11 Units) ====================
  {
    id: 'kra-01', manufacturer: 'Kramer', model: 'VS-622DT', category: 'Matrix Switchers',
    hdmiIn: 6, hdmiOut: 2, resolutionTier: '4K60_420', resolutionLabel: '4K/60 4:2:0 Scaling Matrix',
    transports: ['HDMI', 'HDBaseT'], usbKvm: [], audioProtocols: [],
    physicalAudio: ['PHANTOM', 'ANALOG_4PLUS'],
    audioSummary: '2x Mic/Line In (48V Phantom), DSP Mixer, Stereo Balanced Out',
    control: ['RS232', 'RELAY', 'IR', 'GPIO', 'CEC'], formFactor: '1RU', rackUnits: 1, formLabel: '1RU Full Rack',
    power: ['INTERNAL_AC'], powerLabel: 'Internal 100-240V AC (PoE HDBaseT)',
    specialties: { seamless: true, multiview: false, hdcp23: false },
    summary: '6x2 4K60 4:2:0 HDMI/HDBaseT scaling presentation matrix switcher with built-in audio DSP and Maestro room automation.'
  },
  {
    id: 'kra-02', manufacturer: 'Kramer', model: 'VS-88H2', category: 'Matrix Switchers',
    hdmiIn: 8, hdmiOut: 8, resolutionTier: '4K60_444', resolutionLabel: '4K/60 4:4:4 HDR (18Gbps)',
    transports: ['HDMI'], usbKvm: [], audioProtocols: [],
    physicalAudio: [], audioSummary: 'HDMI Embedded Multi-Channel Audio',
    control: ['RS232', 'CEC'], formFactor: '1RU', rackUnits: 1, formLabel: '1RU Full Rack',
    power: ['INTERNAL_AC'], powerLabel: 'Internal 100-240V AC',
    specialties: { seamless: false, multiview: false, hdcp23: true },
    summary: '8x8 18Gbps 4K60 4:4:4 HDR HDMI matrix switcher with Kramer Equalization & re-Klocking technology.'
  },
  {
    id: 'kra-03', manufacturer: 'Kramer', model: 'VP-554X', category: 'Matrix Switchers',
    hdmiIn: 4, hdmiOut: 2, resolutionTier: '4K60_444', resolutionLabel: '4K/60 4:4:4 Presentation Switcher',
    transports: ['HDMI', 'USB-C', 'HDBaseT'], usbKvm: ['USB_HOST_SWITCH', 'USB_C_PD'],
    audioProtocols: [], physicalAudio: ['PHANTOM', 'ANALOG_4PLUS', 'LOW_Z'],
    audioSummary: 'Mic/Line In (48V), Balanced Line Out, Integrated 2x30W Stereo Amp',
    control: ['RS232', 'RELAY', 'IR', 'GPIO', 'CEC'], formFactor: '1RU', rackUnits: 1, formLabel: '1RU Full Rack',
    power: ['INTERNAL_AC'], powerLabel: 'Internal 100-240V AC',
    specialties: { seamless: true, multiview: false, hdcp23: true },
    summary: '4K60 4:4:4 presentation switcher with HDMI, USB-C (60W PD), and HDBaseT inputs, dual HDMI/HDBaseT outputs, and 2x30W amp.'
  },
  {
    id: 'kra-04', manufacturer: 'Kramer', model: 'VSM-4x4HFS', category: 'Matrix Switchers',
    hdmiIn: 4, hdmiOut: 4, resolutionTier: '1080P60', resolutionLabel: '1080p60 Seamless Matrix & Quad-View',
    transports: ['HDMI'], usbKvm: [], audioProtocols: [],
    physicalAudio: ['ANALOG_4PLUS'], audioSummary: '4x Stereo Balanced Analog Audio In/Out',
    control: ['RS232'], formFactor: '1RU', rackUnits: 1, formLabel: '1RU Full Rack',
    power: ['INTERNAL_AC'], powerLabel: 'Internal 100-240V AC',
    specialties: { seamless: true, multiview: true, hdcp23: false },
    summary: '4x4 seamless matrix switcher, dual-view/quad-view multiviewer, and video wall processor in 1RU.'
  },
  {
    id: 'kra-05', manufacturer: 'Kramer', model: 'KDS-EN7', category: 'AVoIP',
    hdmiIn: 1, hdmiOut: 1, resolutionTier: '4K60_444', resolutionLabel: '4K/60 4:4:4 HDR10 1GbE',
    transports: ['HDMI', 'AVoIP_1G'], usbKvm: ['USB_HOST_SWITCH'],
    audioProtocols: ['Dante', 'AES67'], physicalAudio: ['ANALOG_4PLUS'],
    audioSummary: 'Dante / AES67 + Analog Stereo Audio Embed/De-embed',
    control: ['RS232', 'IR', 'CEC'], formFactor: 'SURFACE', rackUnits: 0, formLabel: 'Surface / Half-Rack',
    power: ['POE'], powerLabel: 'PoE+ (802.3at) or 12V DC',
    specialties: { avoipRole: 'Encoder', avoipBandwidth: '1GbE' },
    summary: '4K60 4:4:4 1GbE AVoIP encoder with HDMI loop-out, USB 2.0 KVM host/device switching, and Dante/AES67 audio.'
  },
  {
    id: 'kra-06', manufacturer: 'Kramer', model: 'KDS-DEC7', category: 'AVoIP',
    hdmiIn: 1, hdmiOut: 1, resolutionTier: '4K60_444', resolutionLabel: '4K/60 4:4:4 Scaling Decoder',
    transports: ['HDMI', 'AVoIP_1G'], usbKvm: ['USB_HOST_SWITCH'],
    audioProtocols: ['Dante', 'AES67'], physicalAudio: ['ANALOG_4PLUS'],
    audioSummary: 'Dante / AES67 + Stereo Balanced Line Out',
    control: ['RS232', 'IR', 'CEC'], formFactor: 'SURFACE', rackUnits: 0, formLabel: 'Surface / Half-Rack',
    power: ['POE'], powerLabel: 'PoE+ (802.3at) or 12V DC',
    specialties: { avoipRole: 'Decoder', avoipBandwidth: '1GbE' },
    summary: '4K60 4:4:4 1GbE AVoIP scaling decoder with local HDMI input, video wall processing, USB KVM, and Dante/AES67.'
  },
  {
    id: 'kra-07', manufacturer: 'Kramer', model: 'KDS-SW3-EN7', category: 'AVoIP',
    hdmiIn: 2, hdmiOut: 1, resolutionTier: '4K60_444', resolutionLabel: '4K/60 4:4:4 3x1 Switcher-Encoder',
    transports: ['HDMI', 'USB-C', 'AVoIP_1G'], usbKvm: ['USB_HOST_SWITCH', 'USB_C_PD'],
    audioProtocols: ['Dante', 'AES67'], physicalAudio: ['ANALOG_4PLUS'],
    audioSummary: 'Dante / AES67 + Analog Line Out',
    control: ['RS232', 'IR', 'CEC'], formFactor: 'SURFACE', rackUnits: 0, formLabel: 'Under-Table / Surface',
    power: ['POE_PLUS_PLUS'], powerLabel: 'PoE++ (60W USB-C PD)',
    specialties: { avoipRole: 'Encoder', avoipBandwidth: '1GbE' },
    summary: '3x1 auto-switching AVoIP encoder with 2x HDMI + 1x USB-C (60W PD), USB 2.0 KVM, and Dante/AES67 audio.'
  },
  {
    id: 'kra-08', manufacturer: 'Kramer', model: 'AFM-20DSP-AEC', category: 'DSPs',
    hdmiIn: 0, hdmiOut: 0, resolutionTier: '1080P60', resolutionLabel: '20-Port Configurable Audio Matrix DSP',
    transports: [], usbKvm: ['USB_AUDIO'], audioProtocols: ['Dante', 'AES67', 'USB_Audio'],
    physicalAudio: ['AEC', 'PHANTOM', 'ANALOG_8PLUS', 'LOW_Z'],
    audioSummary: '20x Configurable Analog Mic/Line (48V + AEC), 64x64 Dante, Built-in 2x60W Amp',
    control: ['RS232', 'GPIO'], formFactor: '1RU', rackUnits: 1, formLabel: '1RU Full Rack',
    power: ['INTERNAL_AC'], powerLabel: 'Internal 100-240V AC',
    specialties: { aecChannels: 12, danteChannels: 64 },
    summary: '20-port configurable analog audio matrix DSP with 12 AEC channels, 64x64 Dante, USB audio, and integrated 2x60W amplifier.'
  },
  {
    id: 'kra-09', manufacturer: 'Kramer', model: 'PA-240Net', category: 'Amplifiers',
    hdmiIn: 0, hdmiOut: 0, resolutionTier: '1080P60', resolutionLabel: 'Dante Network Power Amplifier',
    transports: [], usbKvm: [], audioProtocols: ['Dante', 'AES67'],
    physicalAudio: ['HIGH_Z_70V', 'LOW_Z'],
    audioSummary: '2x 120W @ 4Ω/8Ω or 1x 240W @ 70V/100V + Dante/AES67 & Line In',
    control: ['RS232'], formFactor: 'HALF_RACK', rackUnits: 1, formLabel: '1RU Half-Rack',
    power: ['INTERNAL_AC'], powerLabel: 'Internal 100-240V AC',
    specialties: { ampChannels: 2, ampWattage: 240, ampTopology: '70V/100V & Low-Z' },
    summary: 'Half-rack 240W Dante/AES67 network power amplifier selectable for 2x120W Low-Z or 1x240W 70V/100V operation.'
  },
  {
    id: 'kra-10', manufacturer: 'Kramer', model: 'SL-240C', category: 'Control Processors',
    hdmiIn: 0, hdmiOut: 0, resolutionTier: '1080P60', resolutionLabel: 'Master Room Controller',
    transports: [], usbKvm: [], audioProtocols: [],
    physicalAudio: [], audioSummary: 'No Audio I/O',
    control: ['RS232', 'RELAY', 'IR', 'GPIO'],
    formFactor: 'HALF_RACK', rackUnits: 1, formLabel: '1RU Half-Rack',
    power: ['POE'], powerLabel: 'PoE (802.3af) or 12V DC',
    specialties: { serialPorts: 4, relayPorts: 4, controlSubnet: false },
    summary: 'Compact PoE master space controller featuring 4 bidirectional RS-232, 4 IR, 4 relays, and 4 GPI/O ports.'
  },
  {
    id: 'kra-11', manufacturer: 'Kramer', model: 'VIA Campus2 PLUS', category: 'Wireless Presentation',
    hdmiIn: 1, hdmiOut: 2, resolutionTier: '4K60_444', resolutionLabel: '4K/60 Dual-Display Wireless & HDMI',
    transports: ['HDMI'], usbKvm: ['USB_3'],
    audioProtocols: ['USB_Audio'], physicalAudio: ['ANALOG_4PLUS'],
    audioSummary: '3.5mm Line Out + USB Audio Peripheral Support',
    control: [], formFactor: 'SURFACE', rackUnits: 0, formLabel: 'Compact VESA / Under-Table',
    power: ['INTERNAL_AC'], powerLabel: 'External 19V DC PSU',
    specialties: { maxParticipants: 6, nativeCast: 'AirPlay / Miracast / WebRTC / HDMI In' },
    summary: 'Enterprise wireless presentation and BYOM hub supporting 6 simultaneous screens across dual 4K outputs plus wired HDMI input.'
  },

  // ==================== BIAMP (8 Units) ====================
  {
    id: 'bia-01', manufacturer: 'Biamp', model: 'TesiraFORTE DAN CI', category: 'DSPs',
    hdmiIn: 0, hdmiOut: 0, resolutionTier: '1080P60', resolutionLabel: 'Fixed I/O Conferencing DSP',
    transports: [], usbKvm: ['USB_AUDIO'], audioProtocols: ['Dante', 'AES67', 'USB_Audio'],
    physicalAudio: ['AEC', 'PHANTOM', 'ANALOG_8PLUS'],
    audioSummary: '12x Mic/Line In (48V + AEC), 8x Line Out, 32x32 Dante, USB Audio',
    control: ['RS232', 'GPIO'], formFactor: '1RU', rackUnits: 1, formLabel: '1RU Full Rack',
    power: ['INTERNAL_AC'], powerLabel: 'Internal 100-240V AC',
    specialties: { aecChannels: 12, danteChannels: 32 },
    summary: 'Fixed-architecture 12x8 conferencing audio DSP with 12 channels of Biamp Sona AEC, 32x32 Dante, and USB audio.'
  },
  {
    id: 'bia-02', manufacturer: 'Biamp', model: 'TesiraFORTÉ X 400', category: 'DSPs',
    hdmiIn: 0, hdmiOut: 0, resolutionTier: '1080P60', resolutionLabel: 'Open-Architecture Compact DSP',
    transports: [], usbKvm: ['USB_AUDIO'], audioProtocols: ['Dante', 'AES67', 'AVB', 'USB_Audio'],
    physicalAudio: ['AEC', 'PHANTOM', 'ANALOG_4PLUS'],
    audioSummary: '4x Mic/Line In (48V), 4x Line Out, 8x AEC, 32x32 Dante & AVB, USB Audio',
    control: ['GPIO'], formFactor: 'SURFACE', rackUnits: 0, formLabel: 'Compact Surface / Under-Table / Rack',
    power: ['POE'], powerLabel: 'PoE+ (802.3at)',
    specialties: { aecChannels: 8, danteChannels: 32 },
    summary: 'PoE+ powered open-architecture Tesira DSP featuring simultaneous Dante and AVB networking, 4x4 analog I/O, and 8 AEC channels.'
  },
  {
    id: 'bia-03', manufacturer: 'Biamp', model: 'TesiraFORTÉ X 800', category: 'DSPs',
    hdmiIn: 0, hdmiOut: 0, resolutionTier: '1080P60', resolutionLabel: 'Open-Architecture Compact DSP',
    transports: [], usbKvm: ['USB_AUDIO'], audioProtocols: ['Dante', 'AES67', 'AVB', 'USB_Audio'],
    physicalAudio: ['AEC', 'PHANTOM', 'ANALOG_4PLUS'],
    audioSummary: '4x Mic/Line In (48V), 4x Line Out, 16x AEC, 64x64 Dante & AVB, USB Audio',
    control: ['GPIO'], formFactor: 'SURFACE', rackUnits: 0, formLabel: 'Compact Surface / Under-Table / Rack',
    power: ['POE'], powerLabel: 'PoE+ (802.3at)',
    specialties: { aecChannels: 16, danteChannels: 64 },
    summary: 'Mid-tier TesiraFORTÉ X DSP offering 16 channels of AEC, 64x64 Dante + AVB, 4x4 analog I/O, and 5-port PoE+ network switch.'
  },
  {
    id: 'bia-04', manufacturer: 'Biamp', model: 'TesiraFORTÉ X 1600', category: 'DSPs',
    hdmiIn: 0, hdmiOut: 0, resolutionTier: '1080P60', resolutionLabel: 'High-Capacity Compact DSP',
    transports: [], usbKvm: ['USB_AUDIO'], audioProtocols: ['Dante', 'AES67', 'AVB', 'USB_Audio'],
    physicalAudio: ['AEC', 'PHANTOM', 'ANALOG_4PLUS'],
    audioSummary: '4x Mic/Line In, 4x Line Out, 32x AEC, 128x128 Dante & AVB, USB Audio',
    control: ['GPIO'], formFactor: 'SURFACE', rackUnits: 0, formLabel: 'Compact Surface / Under-Table / Rack',
    power: ['POE'], powerLabel: 'PoE+ (802.3at)',
    specialties: { aecChannels: 32, danteChannels: 128 },
    summary: 'High-channel-count TesiraFORTÉ X processor with 32 channels of AEC and 128x128 simultaneous Dante and AVB audio.'
  },
  {
    id: 'bia-05', manufacturer: 'Biamp', model: 'Devio SCX 400', category: 'DSPs',
    hdmiIn: 0, hdmiOut: 0, resolutionTier: '1080P60', resolutionLabel: 'Zero-Touch Conferencing Hub',
    transports: [], usbKvm: ['USB_AUDIO'], audioProtocols: ['Dante', 'AES67', 'AVB', 'USB_Audio'],
    physicalAudio: ['AEC', 'ANALOG_4PLUS'],
    audioSummary: '4x Parlé Beamtracking Mic Ports, 8x AEC, Dante/AVB, USB Audio',
    control: [], formFactor: 'SURFACE', rackUnits: 0, formLabel: 'Under-Table / Behind-Display',
    power: ['POE'], powerLabel: 'PoE+ (802.3at)',
    specialties: { aecChannels: 8, danteChannels: 32 },
    summary: 'Automated conferencing hub with Biamp Launch auto-tuning, 8 channels of AEC, and 4 PoE+ ports for Parlé mics and amps.'
  },
  {
    id: 'bia-06', manufacturer: 'Biamp', model: 'TesiraSERVER-IO AVB', category: 'DSPs',
    hdmiIn: 0, hdmiOut: 0, resolutionTier: '1080P60', resolutionLabel: 'Enterprise Modular DSP Server',
    transports: [], usbKvm: [], audioProtocols: ['Dante', 'AES67', 'AVB'],
    physicalAudio: ['AEC', 'PHANTOM', 'ANALOG_8PLUS'],
    audioSummary: 'Up to 48 Local Modular Analog I/O + 420x420 AVB / Dante / CobraNet',
    control: ['RS232', 'GPIO'], formFactor: '3RU_PLUS', rackUnits: 3, formLabel: '3RU Modular Chassis',
    power: ['INTERNAL_AC', 'REDUNDANT_PSU'], powerLabel: 'Internal AC (Optional Redundant PSU)',
    specialties: { aecChannels: 48, danteChannels: 128 },
    summary: 'Large-scale modular 3RU audio DSP mainframe supporting up to 48 local I/O channels and enterprise-wide AVB/Dante routing.'
  },
  {
    id: 'bia-07', manufacturer: 'Biamp', model: 'Voltera A 300.4', category: 'Amplifiers',
    hdmiIn: 0, hdmiOut: 0, resolutionTier: '1080P60', resolutionLabel: 'Analog 4-Ch Power Amplifier',
    transports: [], usbKvm: [], audioProtocols: [],
    physicalAudio: ['ANALOG_4PLUS', 'HIGH_Z_70V', 'LOW_Z'],
    audioSummary: '4x 75W (300W Total Power Sharing) @ 4Ω/8Ω/70V/100V',
    control: ['GPIO'], formFactor: 'HALF_RACK', rackUnits: 1, formLabel: '1RU Half-Rack',
    power: ['INTERNAL_AC'], powerLabel: 'Internal 100-240V AC',
    specialties: { ampChannels: 4, ampWattage: 300, ampTopology: '70V/100V & Low-Z' },
    summary: 'Half-rack 4-channel 300W amplifier with asymmetric power sharing across Low-Z and 70V/100V speaker loads.'
  },
  {
    id: 'bia-08', manufacturer: 'Biamp', model: 'Voltera D 1200.4M', category: 'Amplifiers',
    hdmiIn: 0, hdmiOut: 0, resolutionTier: '1080P60', resolutionLabel: 'Networked DSP Amplifier (Dante/AVB)',
    transports: [], usbKvm: [], audioProtocols: ['Dante', 'AES67', 'AVB'],
    physicalAudio: ['ANALOG_4PLUS', 'HIGH_Z_70V', 'LOW_Z'],
    audioSummary: '4x 300W (1200W Total) + Onboard Tesira DSP + Dante & AVB',
    control: ['GPIO'], formFactor: '1RU', rackUnits: 1, formLabel: '1RU Full Rack',
    power: ['INTERNAL_AC'], powerLabel: 'Internal 100-240V AC',
    specialties: { ampChannels: 4, ampWattage: 1200, ampTopology: '70V/100V & Low-Z' },
    summary: '4-channel 1200W networked amplifier with built-in Tesira DSP processing, dual Dante/AVB networking, and 70V/100V/Low-Z support.'
  },

  // ==================== LUMENS (7 Units) ====================
  {
    id: 'lum-01', manufacturer: 'Lumens', model: 'VC-TR60A', category: 'PTZ Cameras',
    hdmiIn: 0, hdmiOut: 1, resolutionTier: '4K60_444', resolutionLabel: '4K/60 Dual-Lens Auto-Tracking PTZ',
    transports: ['HDMI', 'SDI', 'NDI'], usbKvm: ['USB_3'],
    audioProtocols: [], physicalAudio: ['ANALOG_4PLUS'],
    audioSummary: 'Stereo Line In + HDMI / SDI / NDI|HX3 / USB 3.0 Audio Embed',
    control: ['RS232'], formFactor: 'CEILING_PTZ', rackUnits: 0, formLabel: 'Wall / Ceiling PTZ Mount',
    power: ['POE'], powerLabel: 'PoE+ (802.3at) or 12V DC',
    specialties: { opticalZoom: 12, ndiSupport: true, sdiSupport: true, autoTracking: true },
    summary: 'Dual-lens 4K60 AI auto-tracking & speaker-tracking PTZ camera with 12x optical zoom, HDMI, 3G-SDI, USB 3.0, and NDI|HX3.'
  },
  {
    id: 'lum-02', manufacturer: 'Lumens', model: 'VC-A71P-HN', category: 'PTZ Cameras',
    hdmiIn: 0, hdmiOut: 1, resolutionTier: '4K60_444', resolutionLabel: '4K/60 Broadcast 30x PTZ Camera',
    transports: ['HDMI', 'SDI', 'NDI'], usbKvm: [],
    audioProtocols: [], physicalAudio: ['ANALOG_4PLUS'],
    audioSummary: 'Balanced XLR/Line In + 12G-SDI / HDMI / NDI|HX3 Embed',
    control: ['RS232'], formFactor: 'CEILING_PTZ', rackUnits: 0, formLabel: 'Wall / Ceiling PTZ Mount',
    power: ['POE_PLUS_PLUS'], powerLabel: 'PoE++ (802.3bt) or 12V DC',
    specialties: { opticalZoom: 30, ndiSupport: true, sdiSupport: true, autoTracking: false },
    summary: 'Broadcast-grade 4K60 PTZ camera with 30x optical zoom, 12G-SDI, HDMI 2.0, NDI|HX3, and Genlock for live production.'
  },
  {
    id: 'lum-03', manufacturer: 'Lumens', model: 'VC-A51PN', category: 'PTZ Cameras',
    hdmiIn: 0, hdmiOut: 1, resolutionTier: '1080P60', resolutionLabel: '1080p60 20x NDI|HX2 PTZ Camera',
    transports: ['HDMI', 'SDI', 'NDI'], usbKvm: [],
    audioProtocols: [], physicalAudio: ['ANALOG_4PLUS'],
    audioSummary: '3.5mm Line In + HDMI / 3G-SDI / NDI|HX2 Embed',
    control: ['RS232'], formFactor: 'CEILING_PTZ', rackUnits: 0, formLabel: 'Wall / Ceiling PTZ Mount',
    power: ['POE'], powerLabel: 'PoE+ (802.3at) or 12V DC',
    specialties: { opticalZoom: 20, ndiSupport: true, sdiSupport: true, autoTracking: false },
    summary: '20x optical zoom 1080p60 PTZ camera offering simultaneous HDMI, 3G-SDI, and NDI|HX2 streaming over PoE+.'
  },
  {
    id: 'lum-04', manufacturer: 'Lumens', model: 'VC-R31', category: 'PTZ Cameras',
    hdmiIn: 0, hdmiOut: 1, resolutionTier: '1080P60', resolutionLabel: '1080p60 12x USB 3.0/HDMI/IP PTZ',
    transports: ['HDMI'], usbKvm: ['USB_3'],
    audioProtocols: [], physicalAudio: ['ANALOG_4PLUS'],
    audioSummary: '3.5mm Stereo Audio In + USB 3.0 / HDMI Embed',
    control: ['RS232'], formFactor: 'CEILING_PTZ', rackUnits: 0, formLabel: 'Wall / Ceiling PTZ Mount',
    power: ['POE'], powerLabel: 'PoE (802.3af) or 12V DC',
    specialties: { opticalZoom: 12, ndiSupport: false, sdiSupport: false, autoTracking: false },
    summary: 'Wide-angle 72.5° HFOV 12x optical zoom PTZ camera with simultaneous USB 3.0, HDMI, and RTSP/SRT IP outputs.'
  },
  {
    id: 'lum-05', manufacturer: 'Lumens', model: 'OIP-N60D', category: 'AVoIP',
    hdmiIn: 0, hdmiOut: 1, resolutionTier: '4K60_444', resolutionLabel: '4K/60 Dante AV-H & NDI Decoder',
    transports: ['HDMI', 'USB-C', 'AVoIP_1G', 'NDI'], usbKvm: ['USB_3'],
    audioProtocols: ['Dante'], physicalAudio: ['ANALOG_4PLUS'],
    audioSummary: 'Dante AV-H Audio/Video Decode + 3.5mm Analog Line Out',
    control: ['RS232', 'CEC'], formFactor: 'SURFACE', rackUnits: 0, formLabel: 'Compact Surface / Behind-Display',
    power: ['POE'], powerLabel: 'PoE (802.3af) or USB-C',
    specialties: { avoipRole: 'Decoder', avoipBandwidth: '1GbE' },
    summary: '4K60 Dante AV-H and NDI|HX3 decoder with HDMI output and USB-C UVC bridge for bringing IP cameras into Teams/Zoom.'
  },
  {
    id: 'lum-06', manufacturer: 'Lumens', model: 'LC200 CaptureVision', category: 'Matrix Switchers',
    hdmiIn: 4, hdmiOut: 2, resolutionTier: '1080P60', resolutionLabel: '4-Ch 1080p60 Switcher, Recorder & Streamer',
    transports: ['HDMI', 'NDI'], usbKvm: [],
    audioProtocols: [], physicalAudio: ['PHANTOM', 'ANALOG_4PLUS'],
    audioSummary: '4x XLR/TRS Mic/Line In (48V Phantom) + 2x Stereo Line Out',
    control: ['RS232'], formFactor: '1RU', rackUnits: 1, formLabel: '1RU Full Rack',
    power: ['INTERNAL_AC'], powerLabel: 'Internal 100-240V AC',
    specialties: { seamless: true, multiview: true, hdcp23: false },
    summary: '4-channel lecture capture & live production station mixing HDMI and NDI camera sources with quad-view and 1TB internal recording.'
  },
  {
    id: 'lum-07', manufacturer: 'Lumens', model: 'AI-Box1 CamConnect', category: 'Control Processors',
    hdmiIn: 0, hdmiOut: 1, resolutionTier: '1080P60', resolutionLabel: 'Multi-Camera Voice-Tracking Processor',
    transports: ['HDMI', 'AVoIP_1G'], usbKvm: ['USB_3'],
    audioProtocols: ['Dante'], physicalAudio: [],
    audioSummary: 'Receives Beamforming Mic Azimuth Data (Shure/Sennheiser/Nureva)',
    control: ['RS232'], formFactor: 'SURFACE', rackUnits: 0, formLabel: 'Compact Surface / Rack Shelf',
    power: ['POE'], powerLabel: 'PoE+ (802.3at) or 12V DC',
    specialties: { serialPorts: 1, relayPorts: 0, controlSubnet: false },
    summary: 'Voice-activated multi-camera switching processor that steers up to 4 PTZ cameras based on ceiling beamforming mic coordinates.'
  },

  // ==================== SHURE (7 Units) ====================
  {
    id: 'shu-01', manufacturer: 'Shure', model: 'IntelliMix P300', category: 'DSPs',
    hdmiIn: 0, hdmiOut: 0, resolutionTier: '1080P60', resolutionLabel: 'Conferencing Audio DSP',
    transports: [], usbKvm: ['USB_AUDIO'], audioProtocols: ['Dante', 'AES67', 'USB_Audio'],
    physicalAudio: ['AEC', 'ANALOG_4PLUS'],
    audioSummary: '8x AEC Channels, 10x10 Dante/AES67, 2x Analog Block In/Out, USB Audio',
    control: [], formFactor: 'HALF_RACK', rackUnits: 1, formLabel: '1RU Half-Rack',
    power: ['POE'], powerLabel: 'PoE+ (802.3at)',
    specialties: { aecChannels: 8, danteChannels: 10 },
    summary: 'PoE+ powered conferencing DSP with 8 channels of IntelliMix AEC, automixing, noise reduction, Dante/AES67, and USB audio.'
  },
  {
    id: 'shu-02', manufacturer: 'Shure', model: 'ANIUSB-MATRIX', category: 'DSPs',
    hdmiIn: 0, hdmiOut: 0, resolutionTier: '1080P60', resolutionLabel: '4x2 Dante-to-USB Audio Matrix',
    transports: [], usbKvm: ['USB_AUDIO'], audioProtocols: ['Dante', 'AES67', 'USB_Audio'],
    physicalAudio: ['ANALOG_4PLUS'],
    audioSummary: '4x Dante/AES67 In, 2x Dante Out, 1x Analog Block In/Out, USB Audio',
    control: [], formFactor: 'SURFACE', rackUnits: 0, formLabel: 'Compact Under-Table / 1/3 Rack',
    power: ['POE'], powerLabel: 'PoE (802.3af)',
    specialties: { aecChannels: 0, danteChannels: 4 },
    summary: 'Compact PoE Dante-to-USB audio network interface connecting up to 4 Dante channels and 1 analog input to a room PC.'
  },
  {
    id: 'shu-03', manufacturer: 'Shure', model: 'ANI4IN', category: 'DSPs',
    hdmiIn: 0, hdmiOut: 0, resolutionTier: '1080P60', resolutionLabel: '4-Ch Mic/Line Dante Audio Interface',
    transports: [], usbKvm: [], audioProtocols: ['Dante', 'AES67'],
    physicalAudio: ['PHANTOM', 'ANALOG_4PLUS'],
    audioSummary: '4x Mic/Line Inputs (48V Phantom) to 4x Dante/AES67 Network Channels',
    control: [], formFactor: 'SURFACE', rackUnits: 0, formLabel: 'Compact Under-Table / 1/3 Rack',
    power: ['POE'], powerLabel: 'PoE (802.3af)',
    specialties: { aecChannels: 0, danteChannels: 4 },
    summary: '4-channel analog-to-Dante network interface with 48V phantom power and parametric EQ on every channel.'
  },
  {
    id: 'shu-04', manufacturer: 'Shure', model: 'MXA920 Ceiling Array + IntelliMix DSP', category: 'DSPs',
    hdmiIn: 0, hdmiOut: 0, resolutionTier: '1080P60', resolutionLabel: 'Ceiling Array w/ Onboard IntelliMix DSP',
    transports: [], usbKvm: [], audioProtocols: ['Dante', 'AES67'],
    physicalAudio: ['AEC'],
    audioSummary: 'Automatic Coverage Beamforming + 8x AEC + Automixer via Dante/AES67',
    control: [], formFactor: 'CEILING_PTZ', rackUnits: 0, formLabel: 'Drop-Ceiling / Flush / VESA Mount',
    power: ['POE'], powerLabel: 'PoE+ (802.3at)',
    specialties: { aecChannels: 8, danteChannels: 10 },
    summary: 'Next-generation ceiling array microphone with onboard IntelliMix DSP (AEC, automix, noise reduction) and camera tracking coordinates.'
  },
  {
    id: 'shu-05', manufacturer: 'Shure', model: 'MXA710-4FT Linear Array + DSP', category: 'DSPs',
    hdmiIn: 0, hdmiOut: 0, resolutionTier: '1080P60', resolutionLabel: '4ft Linear Array w/ IntelliMix DSP',
    transports: [], usbKvm: [], audioProtocols: ['Dante', 'AES67'],
    physicalAudio: ['AEC'],
    audioSummary: '8x Steerable Lobes + Built-in IntelliMix AEC & Automixer over Dante',
    control: [], formFactor: 'SURFACE', rackUnits: 0, formLabel: 'Wall / Ceiling / Table Flush Mount',
    power: ['POE'], powerLabel: 'PoE (802.3af)',
    specialties: { aecChannels: 8, danteChannels: 9 },
    summary: '4-foot linear beamforming array microphone featuring onboard IntelliMix DSP and Dante/AES67 audio output.'
  },
  {
    id: 'shu-06', manufacturer: 'Shure', model: 'MXW neXt 4', category: 'DSPs',
    hdmiIn: 0, hdmiOut: 0, resolutionTier: '1080P60', resolutionLabel: '4-Ch Wireless System + IntelliMix DSP',
    transports: [], usbKvm: ['USB_AUDIO'], audioProtocols: ['Dante', 'AES67', 'USB_Audio'],
    physicalAudio: ['AEC', 'ANALOG_4PLUS'],
    audioSummary: '4-Ch DECT Wireless Receiver + 4x AEC + Dante/AES67 + Analog + USB-C Audio',
    control: [], formFactor: 'SURFACE', rackUnits: 0, formLabel: 'Networked Charging Base / Rack',
    power: ['POE'], powerLabel: 'PoE+ (802.3at) or AC PSU',
    specialties: { aecChannels: 4, danteChannels: 8 },
    summary: 'All-in-one 4-channel Microflex Wireless transceiver, networked charger, and IntelliMix DSP with Dante, analog, and USB-C audio.'
  },
  {
    id: 'shu-07', manufacturer: 'Shure', model: 'MXW neXt 8', category: 'DSPs',
    hdmiIn: 0, hdmiOut: 0, resolutionTier: '1080P60', resolutionLabel: '8-Ch Wireless System + IntelliMix DSP',
    transports: [], usbKvm: ['USB_AUDIO'], audioProtocols: ['Dante', 'AES67', 'USB_Audio'],
    physicalAudio: ['AEC', 'ANALOG_4PLUS'],
    audioSummary: '8-Ch DECT Wireless Receiver + 8x AEC + Dante/AES67 + Analog + USB-C Audio',
    control: [], formFactor: 'SURFACE', rackUnits: 0, formLabel: 'Networked Charging Base / Rack',
    power: ['POE'], powerLabel: 'PoE+ (802.3at) or AC PSU',
    specialties: { aecChannels: 8, danteChannels: 12 },
    summary: '8-channel Microflex Wireless conferencing system integrating DECT transceiver, IntelliMix AEC DSP, Dante, and USB audio.'
  },

  // ==================== LIGHTWARE (2 Units) ====================
  {
    id: 'lig-01', manufacturer: 'Lightware', model: 'MMX8x4-HT420M', category: 'Matrix Switchers',
    hdmiIn: 4, hdmiOut: 2, resolutionTier: '4K60_420', resolutionLabel: '4K/30 4:4:4 & 4K/60 4:2:0 TPS Matrix',
    transports: ['HDMI', 'HDBaseT'], usbKvm: [], audioProtocols: [],
    physicalAudio: ['PHANTOM', 'ANALOG_4PLUS'],
    audioSummary: 'Mic/Line In (48V Phantom), Balanced Analog Audio De-embed/Embed',
    control: ['RS232', 'RELAY', 'GPIO', 'CEC'], formFactor: '1RU', rackUnits: 1, formLabel: '1RU Full Rack',
    power: ['INTERNAL_AC'], powerLabel: 'Internal 100-240V AC (PoE TPS)',
    specialties: { seamless: false, multiview: false, hdcp23: false },
    summary: '8x4 matrix switcher with 4x HDMI + 4x TPS (HDBaseT) inputs, 2x HDMI + 2x TPS outputs, and built-in Event Manager automation.'
  },
  {
    id: 'lig-02', manufacturer: 'Lightware', model: 'UBEX-PRO20-HDMI-F110', category: 'AVoIP',
    hdmiIn: 2, hdmiOut: 2, resolutionTier: '4K60_444', resolutionLabel: '4K/60 4:4:4 Uncompressed 10GbE Fiber',
    transports: ['HDMI', 'AVoIP_10G'], usbKvm: ['USB_HOST_SWITCH'],
    audioProtocols: [], physicalAudio: ['ANALOG_4PLUS'],
    audioSummary: '7.1 HDMI Audio + Balanced Analog Stereo Breakaway',
    control: ['RS232', 'IR', 'CEC'], formFactor: 'HALF_RACK', rackUnits: 1, formLabel: '1RU Half-Rack',
    power: ['INTERNAL_AC'], powerLabel: 'Internal 100-240V AC',
    specialties: { avoipRole: 'Transceiver', avoipBandwidth: '10GbE' },
    summary: 'Zero-latency 10GbE fiber SDVoE-class transceiver capable of dual-stream 4K60 4:4:4 encoding/decoding and USB KVM.'
  },

  // ==================== SONY (2 Units) ====================
  {
    id: 'son-01', manufacturer: 'Sony', model: 'SRG-A40', category: 'PTZ Cameras',
    hdmiIn: 0, hdmiOut: 1, resolutionTier: '4K60_420', resolutionLabel: '4K/30 AI Auto-Framing PTZ Camera',
    transports: ['HDMI', 'SDI', 'NDI'], usbKvm: ['USB_3'],
    audioProtocols: [], physicalAudio: ['ANALOG_4PLUS'],
    audioSummary: '2x 3.5mm Mic/Line In + HDMI / 3G-SDI / NDI|HX Embed',
    control: ['RS232'], formFactor: 'CEILING_PTZ', rackUnits: 0, formLabel: 'Ceiling / Wall PTZ Mount',
    power: ['POE_PLUS_PLUS'], powerLabel: 'PoE++ (802.3bt) or 19.5V DC',
    specialties: { opticalZoom: 20, ndiSupport: true, sdiSupport: true, autoTracking: true },
    summary: 'Built-in AI analytics PTZ camera with 20x optical zoom (up to 40x Clear Image Zoom), HDMI, 3G-SDI, USB, and NDI|HX.'
  },
  {
    id: 'son-02', manufacturer: 'Sony', model: 'FWD-85BZ40L', category: 'Commercial Displays',
    hdmiIn: 4, hdmiOut: 0, resolutionTier: '4K60_444', resolutionLabel: '85" 4K/120 HDR Deep Black Non-Glare',
    transports: ['HDMI'], usbKvm: [], audioProtocols: [],
    physicalAudio: ['ANALOG_4PLUS'], audioSummary: 'Digital Optical & Analog Line Out + Built-in 2x10W Speakers',
    control: ['RS232', 'CEC'], formFactor: 'VESA_DISPLAY', rackUnits: 0, formLabel: '85" VESA 400x400 Commercial Panel',
    power: ['INTERNAL_AC'], powerLabel: 'Internal 100-240V AC (24/7 Rated)',
    specialties: { screenInches: 85, brightnessNits: 700, dutyCycle: '24/7' },
    summary: '85-inch 700-nit 24/7 commercial BRAVIA display with 47% haze Deep Black Non-Glare coating, 4x HDMI, and Pro Mode.'
  },

  // ==================== ATLONA (1 Unit) ====================
  {
    id: 'atl-01', manufacturer: 'Atlona', model: 'AT-OMNI-512', category: 'AVoIP',
    hdmiIn: 2, hdmiOut: 0, resolutionTier: '4K60_420', resolutionLabel: '4K/60 4:2:0 Dual-Channel 1GbE Encoder',
    transports: ['HDMI', 'AVoIP_1G'], usbKvm: [],
    audioProtocols: ['AES67'], physicalAudio: ['ANALOG_4PLUS'],
    audioSummary: 'AES67 Network Audio + Stereo Analog Audio Embed/De-embed',
    control: ['RS232', 'IR', 'CEC'], formFactor: 'HALF_RACK', rackUnits: 1, formLabel: '1RU Half-Rack',
    power: ['POE'], powerLabel: 'PoE (802.3af) or 48V DC',
    specialties: { avoipRole: 'Encoder', avoipBandwidth: '1GbE' },
    summary: 'Dual-channel networked AV encoder with 2 independent HDMI inputs, ultra-low-latency VCx compression, and AES67 audio.'
  },

  // ==================== BARCO (1 Unit) ====================
  {
    id: 'bar-01', manufacturer: 'Barco', model: 'ClickShare CX-50 Gen 2', category: 'Wireless Presentation',
    hdmiIn: 1, hdmiOut: 2, resolutionTier: '4K60_420', resolutionLabel: '4K Dual-Display Wireless Conferencing',
    transports: ['HDMI', 'USB-C'], usbKvm: ['USB_HOST_SWITCH', 'USB_3'],
    audioProtocols: ['USB_Audio'], physicalAudio: [],
    audioSummary: 'Wireless Room Camera, Mic & Speakerphone Bridging',
    control: [], formFactor: 'SURFACE', rackUnits: 0, formLabel: 'Compact Surface / Wall Mount',
    power: ['INTERNAL_AC'], powerLabel: 'External 24V DC PSU',
    specialties: { maxParticipants: 2, nativeCast: 'ClickShare Button / AirPlay / Google Cast / Miracast / USB-C In' },
    summary: 'Wireless BYOM conferencing system supporting dual-screen 4K output, wired USB-C/HDMI input, and wireless room peripheral bridging.'
  },

  // ==================== BOSE PROFESSIONAL (1 Unit) ====================
  {
    id: 'bos-01', manufacturer: 'Bose Professional', model: 'PowerShareX PSX2404D', category: 'Amplifiers',
    hdmiIn: 0, hdmiOut: 0, resolutionTier: '1080P60', resolutionLabel: '2400W 4-Ch Dante Smart Amplifier',
    transports: [], usbKvm: [], audioProtocols: ['Dante', 'AES67'],
    physicalAudio: ['ANALOG_4PLUS', 'HIGH_Z_70V', 'LOW_Z'],
    audioSummary: '4x 600W (2400W Asymmetric PowerShare) @ 4Ω/8Ω/70V/100V + 4x4 Dante',
    control: ['GPIO'], formFactor: '1RU', rackUnits: 1, formLabel: '1RU Full Rack',
    power: ['INTERNAL_AC'], powerLabel: 'Internal Universal PowerMatch AC',
    specialties: { ampChannels: 4, ampWattage: 2400, ampTopology: '70V/100V & Low-Z' },
    summary: '1RU 4-channel 2400W Dante smart amplifier featuring PowerShare asymmetric load allocation and onboard Bose loudspeaker DSP presets.'
  },

  // ==================== VADDIO (6 Units) ====================
  {
    id: 'vad-01', manufacturer: 'Vaddio', model: 'RoboSHOT 30E HDBT', category: 'PTZ Cameras',
    hdmiIn: 0, hdmiOut: 1, resolutionTier: '1080P60', resolutionLabel: '1080p60 30x Optical Zoom HDBaseT PTZ',
    transports: ['HDMI', 'SDI', 'HDBaseT'], usbKvm: [],
    audioProtocols: [], physicalAudio: [],
    audioSummary: 'IP RTSP/RTMP Stream + Simultaneous HDMI / 3G-SDI / OneLINK HDBaseT',
    control: ['RS232'], formFactor: 'CEILING_PTZ', rackUnits: 0, formLabel: 'Wall / Ceiling PTZ Mount',
    power: ['POE'], powerLabel: 'PoE+ (802.3at) or OneLINK HDBaseT',
    specialties: { opticalZoom: 30, ndiSupport: false, sdiSupport: true, autoTracking: false },
    summary: 'Enterprise 30x optical zoom 1080p60 PTZ camera with native OneLINK HDBaseT, HDMI, 3G-SDI, and IP streaming for lecture halls.'
  },
  {
    id: 'vad-02', manufacturer: 'Vaddio', model: 'RoboSHOT 12E USB', category: 'PTZ Cameras',
    hdmiIn: 0, hdmiOut: 1, resolutionTier: '1080P60', resolutionLabel: '1080p60 12x Optical Zoom USB 3.0 PTZ',
    transports: ['HDMI'], usbKvm: ['USB_3'],
    audioProtocols: [], physicalAudio: [],
    audioSummary: 'Simultaneous USB 3.0 UVC, HDMI & IP H.264 Streaming',
    control: ['RS232'], formFactor: 'CEILING_PTZ', rackUnits: 0, formLabel: 'Wall / Ceiling PTZ Mount',
    power: ['POE'], powerLabel: 'PoE+ (802.3at) or 12V DC',
    specialties: { opticalZoom: 12, ndiSupport: false, sdiSupport: false, autoTracking: false },
    summary: 'Wide-angle 70.2° HFOV 12x optical zoom conferencing PTZ camera with uncompressed USB 3.0, HDMI, and IP streaming.'
  },
  {
    id: 'vad-03', manufacturer: 'Vaddio', model: 'RoboSHOT 20 UHD', category: 'PTZ Cameras',
    hdmiIn: 0, hdmiOut: 1, resolutionTier: '4K60_420', resolutionLabel: '4K/30 UHD 20x Optical Zoom PTZ',
    transports: ['HDMI', 'SDI', 'HDBaseT'], usbKvm: [],
    audioProtocols: [], physicalAudio: [],
    audioSummary: 'Simultaneous 4K HDMI, 4K OneLINK HDBaseT, 3G-SDI & IP Stream',
    control: ['RS232'], formFactor: 'CEILING_PTZ', rackUnits: 0, formLabel: 'Wall / Ceiling PTZ Mount',
    power: ['POE'], powerLabel: 'PoE+ (802.3at) or OneLINK HDBaseT',
    specialties: { opticalZoom: 20, ndiSupport: false, sdiSupport: true, autoTracking: false },
    summary: 'Ultra HD 4K/30 20x optical zoom PTZ camera with Exmor R 4K CMOS sensor, HDMI, HDBaseT, and 3G-SDI outputs.'
  },
  {
    id: 'vad-04', manufacturer: 'Vaddio', model: 'IntelliSHOT Auto-Tracking Camera', category: 'PTZ Cameras',
    hdmiIn: 0, hdmiOut: 1, resolutionTier: '1080P60', resolutionLabel: '1080p60 30x ePTZ Auto-Tracking + Mics',
    transports: ['HDMI'], usbKvm: ['USB_3', 'USB_AUDIO'],
    audioProtocols: ['USB_Audio'], physicalAudio: ['AEC', 'ANALOG_4PLUS'],
    audioSummary: 'Dual Integrated Beamforming Mics w/ AEC + Balanced Line In/Out + USB 3.0',
    control: [], formFactor: 'CEILING_PTZ', rackUnits: 0, formLabel: 'Wall / Display Mount',
    power: ['POE'], powerLabel: 'PoE+ (802.3at) or 12V DC',
    specialties: { opticalZoom: 30, ndiSupport: false, sdiSupport: false, autoTracking: true },
    summary: 'All-in-one IntelliFrame auto-tracking conferencing camera featuring 30x zoom, built-in beamforming mics with AEC, HDMI, and USB 3.0.'
  },
  {
    id: 'vad-05', manufacturer: 'Vaddio', model: 'EasyIP 20 PTZ Camera', category: 'PTZ Cameras',
    hdmiIn: 0, hdmiOut: 1, resolutionTier: '1080P60', resolutionLabel: '1080p60 20x AVoIP / Dante Camera',
    transports: ['HDMI', 'AVoIP_1G'], usbKvm: [],
    audioProtocols: ['Dante'], physicalAudio: [],
    audioSummary: 'EasyIP Network Video + Dante Audio Ecosystem Compatible',
    control: ['RS232'], formFactor: 'CEILING_PTZ', rackUnits: 0, formLabel: 'Wall / Ceiling PTZ Mount',
    power: ['POE'], powerLabel: 'PoE+ (802.3at)',
    specialties: { opticalZoom: 20, ndiSupport: false, sdiSupport: false, autoTracking: false },
    summary: 'Networked 20x optical zoom EasyIP AV-over-IP PTZ camera delivering low-latency 1080p60 video over standard 1GbE PoE+ switches.'
  },
  {
    id: 'vad-06', manufacturer: 'Vaddio', model: 'AV Bridge 2x1', category: 'AVoIP',
    hdmiIn: 2, hdmiOut: 1, resolutionTier: '1080P60', resolutionLabel: '2x1 Presentation Switcher & USB 3.0 Bridge',
    transports: ['HDMI', 'AVoIP_1G'], usbKvm: ['USB_3', 'USB_AUDIO'],
    audioProtocols: ['Dante', 'USB_Audio'], physicalAudio: ['PHANTOM', 'ANALOG_4PLUS'],
    audioSummary: '2x2 Dante + 2x Mic/Line In (48V Phantom) + 2x Line Out + USB 3.0 Audio',
    control: ['RS232', 'GPIO'], formFactor: 'HALF_RACK', rackUnits: 1, formLabel: '1RU Half-Rack',
    power: ['POE'], powerLabel: 'PoE+ (802.3at) or 12V DC',
    specialties: { avoipRole: 'Transceiver', avoipBandwidth: '1GbE' },
    summary: '2x1 HDMI/EasyIP matrix switcher and USB 3.0 UVC/UAC soft-codec bridge with 2x2 Dante and phantom-powered analog audio.'
  },

  // ==================== AVER (16 Units) ====================
  {
    id: 'ave-01', manufacturer: 'AVer', model: 'TR535', category: 'PTZ Cameras',
    hdmiIn: 0, hdmiOut: 1, resolutionTier: '4K60_444', resolutionLabel: '4K/60 Dual-Lens 30x AI Auto-Tracking PTZ',
    transports: ['HDMI', 'SDI', 'NDI'], usbKvm: ['USB_3'],
    audioProtocols: [], physicalAudio: ['ANALOG_4PLUS'],
    audioSummary: '3.5mm Mic/Line In + HDMI / 3G-SDI / NDI|HX3 / USB 3.0 Audio Embed',
    control: ['RS232'], formFactor: 'CEILING_PTZ', rackUnits: 0, formLabel: 'Wall / Ceiling PTZ Mount',
    power: ['POE'], powerLabel: 'PoE+ (802.3at) or 12V DC',
    specialties: { opticalZoom: 30, ndiSupport: true, sdiSupport: true, autoTracking: true },
    summary: 'Flagship dual-lens 4K60 30x optical zoom AI auto-tracking PTZ camera with wide-angle panorama lens, HDMI, 3G-SDI, USB 3.0, and NDI|HX3.'
  },
  {
    id: 'ave-02', manufacturer: 'AVer', model: 'TR315', category: 'PTZ Cameras',
    hdmiIn: 0, hdmiOut: 1, resolutionTier: '4K60_444', resolutionLabel: '4K/60 12x AI Auto-Tracking PTZ Camera',
    transports: ['HDMI', 'SDI', 'NDI'], usbKvm: ['USB_3'],
    audioProtocols: [], physicalAudio: ['ANALOG_4PLUS'],
    audioSummary: '3.5mm Mic/Line In + Simultaneous HDMI / 3G-SDI / USB 3.0 / NDI|HX3',
    control: ['RS232'], formFactor: 'CEILING_PTZ', rackUnits: 0, formLabel: 'Wall / Ceiling PTZ Mount',
    power: ['POE'], powerLabel: 'PoE+ (802.3at) or 12V DC',
    specialties: { opticalZoom: 12, ndiSupport: true, sdiSupport: true, autoTracking: true },
    summary: '4K60 12x optical zoom AI presenter/zone tracking PTZ camera with simultaneous HDMI, 3G-SDI, USB 3.0, and NDI|HX3 streaming.'
  },
  {
    id: 'ave-03', manufacturer: 'AVer', model: 'PTC330UV2', category: 'PTZ Cameras',
    hdmiIn: 0, hdmiOut: 1, resolutionTier: '4K60_420', resolutionLabel: '4K/30 30x Optical Zoom AI Tracking PTZ',
    transports: ['HDMI', 'SDI'], usbKvm: ['USB_3'],
    audioProtocols: [], physicalAudio: ['ANALOG_4PLUS'],
    audioSummary: '3.5mm Line/Mic In + HDMI / 3G-SDI / USB 3.0 / IP Stream',
    control: ['RS232'], formFactor: 'CEILING_PTZ', rackUnits: 0, formLabel: 'Wall / Ceiling PTZ Mount',
    power: ['POE'], powerLabel: 'PoE+ (802.3at) or 12V DC',
    specialties: { opticalZoom: 30, ndiSupport: false, sdiSupport: true, autoTracking: true },
    summary: '30x optical zoom 4K30 AI auto-tracking camera engineered for large classrooms and auditoriums with HDMI, 3G-SDI, and USB 3.0.'
  },
  {
    id: 'ave-04', manufacturer: 'AVer', model: 'PTZ330UNV2', category: 'PTZ Cameras',
    hdmiIn: 0, hdmiOut: 1, resolutionTier: '4K60_444', resolutionLabel: '4K/60 30x NDI|HX3 Pro PTZ Camera',
    transports: ['HDMI', 'SDI', 'NDI'], usbKvm: ['USB_3'],
    audioProtocols: [], physicalAudio: ['ANALOG_4PLUS'],
    audioSummary: '3.5mm Mic/Line In + HDMI / 3G-SDI / NDI|HX3 / USB 3.0',
    control: ['RS232'], formFactor: 'CEILING_PTZ', rackUnits: 0, formLabel: 'Wall / Ceiling PTZ Mount',
    power: ['POE'], powerLabel: 'PoE+ (802.3at) or 12V DC',
    specialties: { opticalZoom: 30, ndiSupport: true, sdiSupport: true, autoTracking: false },
    summary: 'Professional 4K60 30x optical zoom PTZ camera featuring SmartShoot preset tracking, NDI|HX3, HDMI, 3G-SDI, and USB 3.0.'
  },
  {
    id: 'ave-05', manufacturer: 'AVer', model: 'CAM550', category: 'PTZ Cameras',
    hdmiIn: 0, hdmiOut: 1, resolutionTier: '4K60_420', resolutionLabel: '4K/30 Dual-Lens Conferencing PTZ',
    transports: ['HDMI'], usbKvm: ['USB_3'],
    audioProtocols: [], physicalAudio: [],
    audioSummary: 'USB 3.1 UVC + HDMI Dual-Stream Conferencing Output',
    control: ['RS232'], formFactor: 'CEILING_PTZ', rackUnits: 0, formLabel: 'Wall / Display Mount',
    power: ['POE'], powerLabel: 'PoE+ (802.3at) or 12V DC',
    specialties: { opticalZoom: 12, ndiSupport: false, sdiSupport: false, autoTracking: true },
    summary: 'Dual-lens 4K conferencing PTZ camera (12x optical zoom PTZ + secondary AI room overview lens) with gesture control and Smart Gallery.'
  },
  {
    id: 'ave-06', manufacturer: 'AVer', model: 'TR335', category: 'PTZ Cameras',
    hdmiIn: 0, hdmiOut: 1, resolutionTier: '4K60_444', resolutionLabel: '4K/60 30x AI Auto-Tracking PTZ Camera',
    transports: ['HDMI', 'SDI', 'NDI'], usbKvm: ['USB_3'],
    audioProtocols: [], physicalAudio: ['ANALOG_4PLUS'],
    audioSummary: '3.5mm Mic/Line In + Simultaneous HDMI / 3G-SDI / USB 3.0 / NDI|HX3',
    control: ['RS232'], formFactor: 'CEILING_PTZ', rackUnits: 0, formLabel: 'Wall / Ceiling PTZ Mount',
    power: ['POE'], powerLabel: 'PoE+ (802.3at) or 12V DC',
    specialties: { opticalZoom: 30, ndiSupport: true, sdiSupport: true, autoTracking: true },
    summary: 'High-zoom 4K60 30x optical zoom AI presenter/zone auto-tracking PTZ camera with HDMI, 3G-SDI, USB 3.0, and NDI|HX3.'
  },
  {
    id: 'ave-07', manufacturer: 'AVer', model: 'TR323NV2', category: 'PTZ Cameras',
    hdmiIn: 0, hdmiOut: 1, resolutionTier: '4K60_420', resolutionLabel: '4K/30 21x NDI|HX2 Auto-Tracking PTZ',
    transports: ['HDMI', 'SDI', 'NDI'], usbKvm: ['USB_3'],
    audioProtocols: [], physicalAudio: ['ANALOG_4PLUS'],
    audioSummary: '3.5mm Mic/Line In + HDMI / 3G-SDI / NDI|HX2 / USB 3.0',
    control: ['RS232'], formFactor: 'CEILING_PTZ', rackUnits: 0, formLabel: 'Wall / Ceiling PTZ Mount',
    power: ['POE'], powerLabel: 'PoE+ (802.3at) or 12V DC',
    specialties: { opticalZoom: 21, ndiSupport: true, sdiSupport: true, autoTracking: true },
    summary: '21x optical zoom 4K30 AI auto-tracking PTZ camera with NDI|HX2, 3G-SDI, HDMI, and USB 3.0 for mid-to-large auditoriums.'
  },
  {
    id: 'ave-08', manufacturer: 'AVer', model: 'TR211', category: 'PTZ Cameras',
    hdmiIn: 0, hdmiOut: 1, resolutionTier: '1080P60', resolutionLabel: '1080p60 12x AI Auto-Tracking PTZ',
    transports: ['HDMI'], usbKvm: ['USB_3'],
    audioProtocols: [], physicalAudio: ['ANALOG_4PLUS'],
    audioSummary: '3.5mm Line/Mic In + HDMI / USB 3.0 / IP Stream',
    control: ['RS232'], formFactor: 'CEILING_PTZ', rackUnits: 0, formLabel: 'Wall / Ceiling PTZ Mount',
    power: ['POE'], powerLabel: 'PoE+ (802.3at) or 12V DC',
    specialties: { opticalZoom: 12, ndiSupport: false, sdiSupport: false, autoTracking: true },
    summary: 'Cost-effective 1080p60 12x optical zoom AI auto-tracking PTZ camera with HDMI, USB 3.0, and RTSP/RTMP streaming for classrooms.'
  },
  {
    id: 'ave-09', manufacturer: 'AVer', model: 'PTZ310UNV2', category: 'PTZ Cameras',
    hdmiIn: 0, hdmiOut: 1, resolutionTier: '4K60_444', resolutionLabel: '4K/60 12x NDI|HX3 Pro PTZ Camera',
    transports: ['HDMI', 'SDI', 'NDI'], usbKvm: ['USB_3'],
    audioProtocols: [], physicalAudio: ['ANALOG_4PLUS'],
    audioSummary: '3.5mm Mic/Line In + Simultaneous HDMI / 3G-SDI / NDI|HX3 / USB 3.0',
    control: ['RS232'], formFactor: 'CEILING_PTZ', rackUnits: 0, formLabel: 'Wall / Ceiling PTZ Mount',
    power: ['POE'], powerLabel: 'PoE+ (802.3at) or 12V DC',
    specialties: { opticalZoom: 12, ndiSupport: true, sdiSupport: true, autoTracking: false },
    summary: 'Professional 4K60 12x optical zoom PTZ camera featuring NDI|HX3, 3G-SDI, HDMI, USB 3.0, and SmartShoot multi-preset switching.'
  },
  {
    id: 'ave-10', manufacturer: 'AVer', model: 'PTZ211', category: 'PTZ Cameras',
    hdmiIn: 0, hdmiOut: 1, resolutionTier: '1080P60', resolutionLabel: '1080p60 12x Pro AV PTZ Camera',
    transports: ['HDMI', 'SDI'], usbKvm: ['USB_3'],
    audioProtocols: [], physicalAudio: ['ANALOG_4PLUS'],
    audioSummary: '3.5mm Line/Mic In + HDMI / 3G-SDI / USB 3.0 / IP Stream',
    control: ['RS232'], formFactor: 'CEILING_PTZ', rackUnits: 0, formLabel: 'Wall / Ceiling PTZ Mount',
    power: ['POE'], powerLabel: 'PoE+ (802.3at) or 12V DC',
    specialties: { opticalZoom: 12, ndiSupport: false, sdiSupport: true, autoTracking: false },
    summary: '1080p60 12x optical zoom pro AV PTZ camera delivering simultaneous 3G-SDI, HDMI, USB 3.0, and IP streaming over PoE+.'
  },
  {
    id: 'ave-11', manufacturer: 'AVer', model: 'MD330U', category: 'PTZ Cameras',
    hdmiIn: 0, hdmiOut: 1, resolutionTier: '4K60_420', resolutionLabel: '4K/30 30x Medical-Grade Detachable PTZ',
    transports: ['HDMI'], usbKvm: ['USB_3', 'USB_AUDIO'],
    audioProtocols: ['USB_Audio'], physicalAudio: ['AEC'],
    audioSummary: 'Integrated Speakerphone Base w/ Noise Reduction & AEC + USB 3.0 / HDMI',
    control: ['RS232'], formFactor: 'CEILING_PTZ', rackUnits: 0, formLabel: 'Cart / Wall / Ceiling Medical Mount',
    power: ['INTERNAL_AC'], powerLabel: 'Medical-Grade IEC 60601-1 PSU',
    specialties: { opticalZoom: 30, ndiSupport: false, sdiSupport: false, autoTracking: false },
    summary: 'IEC 60601-1 medical-grade 4K 30x optical zoom PTZ camera with detachable handheld head and integrated speakerphone audio for telehealth.'
  },
  {
    id: 'ave-12', manufacturer: 'AVer', model: 'CAM570', category: 'PTZ Cameras',
    hdmiIn: 0, hdmiOut: 1, resolutionTier: '4K60_420', resolutionLabel: '4K/30 Dual-Lens Audio-Tracking PTZ',
    transports: ['HDMI'], usbKvm: ['USB_3'],
    audioProtocols: [], physicalAudio: [],
    audioSummary: 'Built-in 3-Pair Voice Sensor Array (Audio Tracking) + USB 3.1 / HDMI',
    control: ['RS232'], formFactor: 'CEILING_PTZ', rackUnits: 0, formLabel: 'Wall / Display Mount',
    power: ['INTERNAL_AC'], powerLabel: 'External 12V DC PSU',
    specialties: { opticalZoom: 12, ndiSupport: false, sdiSupport: false, autoTracking: true },
    summary: 'Dual-lens 4K conferencing PTZ (36x total zoom / 12x optical + AI overview lens) with built-in voice sensors for automatic speaker tracking.'
  },
  {
    id: 'ave-13', manufacturer: 'AVer', model: 'CAM520 Pro3', category: 'PTZ Cameras',
    hdmiIn: 0, hdmiOut: 1, resolutionTier: '1080P60', resolutionLabel: '1080p60 12x Optical (36x Total) Conferencing PTZ',
    transports: ['HDMI'], usbKvm: ['USB_3'],
    audioProtocols: [], physicalAudio: [],
    audioSummary: 'USB 3.1 UVC + HDMI + RTSP/RTMP IP Simultaneous Output',
    control: ['RS232'], formFactor: 'CEILING_PTZ', rackUnits: 0, formLabel: 'Wall / Display Mount',
    power: ['POE'], powerLabel: 'PoE+ (802.3at) or 12V DC',
    specialties: { opticalZoom: 12, ndiSupport: false, sdiSupport: false, autoTracking: true },
    summary: 'Enterprise conferencing PTZ camera with 12x optical zoom (36x total zoom), SmartFrame auto-framing, HDMI, USB 3.1, and PoE+.'
  },
  {
    id: 'ave-14', manufacturer: 'AVer', model: 'VB350', category: 'PTZ Cameras',
    hdmiIn: 0, hdmiOut: 1, resolutionTier: '4K60_420', resolutionLabel: '4K Dual-Lens Videobar w/ 14-Mic Array',
    transports: ['HDMI'], usbKvm: ['USB_3', 'USB_AUDIO'],
    audioProtocols: ['USB_Audio'], physicalAudio: ['AEC', 'ANALOG_4PLUS'],
    audioSummary: '14-Element Beamforming Mic Array w/ AEC + Stereo Speakers + USB 3.1 / HDMI',
    control: [], formFactor: 'SURFACE', rackUnits: 0, formLabel: 'Wall / Display-Mount Videobar',
    power: ['INTERNAL_AC'], powerLabel: 'External 12V DC PSU',
    specialties: { opticalZoom: 12, ndiSupport: false, sdiSupport: false, autoTracking: true },
    summary: 'All-in-one 4K dual-lens conferencing videobar with 18x hybrid zoom, 14-mic beamforming array, acoustic fence, and speaker tracking.'
  },
  {
    id: 'ave-15', manufacturer: 'AVer', model: 'FONE700', category: 'DSPs',
    hdmiIn: 0, hdmiOut: 0, resolutionTier: '1080P60', resolutionLabel: 'Ceiling Speakerphone & Conferencing Audio DSP',
    transports: [], usbKvm: ['USB_3', 'USB_AUDIO'], audioProtocols: ['USB_Audio'],
    physicalAudio: ['AEC', 'ANALOG_4PLUS'],
    audioSummary: '21-Mic Beamforming Ceiling Array w/ AEC + Speaker + USB 3.0 / Analog In/Out',
    control: [], formFactor: 'CEILING_PTZ', rackUnits: 0, formLabel: 'Ceiling / VESA Mount + Hub',
    power: ['POE_PLUS_PLUS'], powerLabel: 'PoE++ (802.3bt) Daisy-Chainable',
    specialties: { aecChannels: 8, danteChannels: 0 },
    summary: 'Ceiling-mounted conferencing speakerphone and DSP hub with 21 directional microphones, integrated speaker, AEC, and USB 3.0.'
  },
  {
    id: 'ave-16', manufacturer: 'AVer', model: 'MT300N', category: 'Matrix Switchers',
    hdmiIn: 3, hdmiOut: 2, resolutionTier: '4K60_420', resolutionLabel: '4K/30 Multi-Camera Matrix & Tracking Box',
    transports: ['HDMI', 'NDI'], usbKvm: ['USB_3', 'USB_AUDIO'],
    audioProtocols: ['USB_Audio'], physicalAudio: ['ANALOG_4PLUS'],
    audioSummary: '3.5mm Line In/Out + HDMI / NDI / USB Audio Embedding',
    control: ['RS232'], formFactor: 'HALF_RACK', rackUnits: 1, formLabel: '1RU Half-Rack / Surface',
    power: ['POE'], powerLabel: 'PoE+ (802.3at) or 12V DC',
    specialties: { seamless: true, multiview: true, hdcp23: false },
    summary: 'Multimedia matrix and multi-camera tracking processor with 3x HDMI + 1x USB + NDI inputs, dual HDMI/USB outputs, and quad-view.'
  },

  // ==================== MARSHALL ELECTRONICS (4 Units) ====================
  {
    id: 'mar-01', manufacturer: 'Marshall Electronics', model: 'CV630-NDI', category: 'PTZ Cameras',
    hdmiIn: 0, hdmiOut: 1, resolutionTier: '4K60_420', resolutionLabel: '4K/30 30x Optical Zoom NDI|HX PTZ',
    transports: ['HDMI', 'SDI', 'NDI'], usbKvm: [],
    audioProtocols: [], physicalAudio: ['ANALOG_4PLUS'],
    audioSummary: '3.5mm Mic/Line In + Simultaneous HDMI / 3G-SDI / NDI|HX2 Embed',
    control: ['RS232'], formFactor: 'CEILING_PTZ', rackUnits: 0, formLabel: 'Wall / Ceiling PTZ Mount',
    power: ['POE'], powerLabel: 'PoE+ (802.3at) or 12V DC',
    specialties: { opticalZoom: 30, ndiSupport: true, sdiSupport: true, autoTracking: false },
    summary: 'Broadcast-grade 4K30 UHD 30x optical zoom PTZ camera with simultaneous NDI|HX2, HDMI 2.0, and 3G-SDI outputs.'
  },
  {
    id: 'mar-02', manufacturer: 'Marshall Electronics', model: 'CV730-ND3', category: 'PTZ Cameras',
    hdmiIn: 0, hdmiOut: 1, resolutionTier: '4K60_444', resolutionLabel: '4K/60 30x 12G-SDI & NDI|HX3 PTZ',
    transports: ['HDMI', 'SDI', 'NDI'], usbKvm: ['USB_3'],
    audioProtocols: [], physicalAudio: ['ANALOG_4PLUS'],
    audioSummary: '3.5mm Stereo Mic/Line In + 12G-SDI / HDMI 2.0 / NDI|HX3 / USB 3.0',
    control: ['RS232'], formFactor: 'CEILING_PTZ', rackUnits: 0, formLabel: 'Wall / Ceiling PTZ Mount',
    power: ['POE_PLUS_PLUS'], powerLabel: 'PoE++ (802.3bt) or 12V DC',
    specialties: { opticalZoom: 30, ndiSupport: true, sdiSupport: true, autoTracking: false },
    summary: 'Flagship 4K60 30x optical zoom broadcast PTZ camera equipped with 12G-SDI, HDMI 2.0, USB 3.0, and NDI|HX3.'
  },
  {
    id: 'mar-03', manufacturer: 'Marshall Electronics', model: 'CV620-WH4', category: 'PTZ Cameras',
    hdmiIn: 0, hdmiOut: 1, resolutionTier: '1080P60', resolutionLabel: '1080p60 20x 3G-SDI & HDMI PTZ',
    transports: ['HDMI', 'SDI'], usbKvm: [],
    audioProtocols: [], physicalAudio: ['ANALOG_4PLUS'],
    audioSummary: '3.5mm Line In + Simultaneous 3G-SDI & HDMI Embed',
    control: ['RS232'], formFactor: 'CEILING_PTZ', rackUnits: 0, formLabel: 'Wall / Ceiling PTZ Mount',
    power: ['POE'], powerLabel: 'PoE+ (802.3at) or 12V DC',
    specialties: { opticalZoom: 20, ndiSupport: false, sdiSupport: true, autoTracking: false },
    summary: '20x optical zoom 1080p60 PTZ camera built for broadcast, courtrooms, and houses of worship with simultaneous 3G-SDI and HDMI.'
  },
  {
    id: 'mar-04', manufacturer: 'Marshall Electronics', model: 'CV612HT-4K', category: 'PTZ Cameras',
    hdmiIn: 0, hdmiOut: 1, resolutionTier: '4K60_420', resolutionLabel: '4K/30 12x HDBaseT & HDMI PTZ',
    transports: ['HDMI', 'HDBaseT'], usbKvm: [],
    audioProtocols: [], physicalAudio: ['ANALOG_4PLUS'],
    audioSummary: '3.5mm Line In + HDBaseT (Video/Audio/PoE/RS-232) & HDMI',
    control: ['RS232'], formFactor: 'CEILING_PTZ', rackUnits: 0, formLabel: 'Wall / Ceiling PTZ Mount',
    power: ['POE'], powerLabel: 'PoE+ via HDBaseT or 12V DC',
    specialties: { opticalZoom: 12, ndiSupport: false, sdiSupport: false, autoTracking: false },
    summary: 'One-cable 4K UHD 12x optical zoom PTZ camera transmitting 4K video, audio, power, and RS-232 control over HDBaseT.'
  },

  // ==================== VISIONARY (19 Core 5-Series Hardware Units) ====================
  {
    id: 'vis-01', manufacturer: 'Visionary', model: 'DuetE-5 Encoder', category: 'AVoIP',
    hdmiIn: 1, hdmiOut: 0, resolutionTier: '4K60_444', resolutionLabel: '4K/60 4:4:4 1GbE Duet Encoder',
    transports: ['HDMI', 'USB-C', 'AVoIP_1G'], usbKvm: ['USB_HOST_SWITCH'],
    audioProtocols: ['Dante', 'AES67'], physicalAudio: ['ANALOG_4PLUS'],
    audioSummary: 'Native Dante / AES67 + Stereo Analog Audio Input + Expansion Ethernet Port',
    control: ['RS232', 'IR', 'CEC'], formFactor: 'SURFACE', rackUnits: 0, formLabel: 'Surface Mount Box',
    power: ['POE'], powerLabel: 'PoE (802.3af) or 12V DC',
    specialties: { avoipRole: 'Encoder', avoipBandwidth: '1GbE' },
    summary: 'Duet 5-Series surface mount 1GbE encoder for 4K60 4:4:4 UHD video with HDMI, USB-C, stereo analog audio inputs, native Dante/AES67, and expansion Ethernet port.'
  },
  {
    id: 'vis-02', manufacturer: 'Visionary', model: 'E5200 Encoder', category: 'AVoIP',
    hdmiIn: 1, hdmiOut: 0, resolutionTier: '4K60_444', resolutionLabel: '4K/60 4:4:4 1GbE Dual-Input Encoder',
    transports: ['HDMI', 'USB-C', 'AVoIP_1G'], usbKvm: ['USB_HOST_SWITCH'],
    audioProtocols: [], physicalAudio: ['ANALOG_4PLUS'],
    audioSummary: 'Stereo Analog Audio Input (Upgradeable to Dante / AES67)',
    control: ['RS232', 'IR', 'CEC'], formFactor: 'SURFACE', rackUnits: 0, formLabel: 'Surface Mount Box',
    power: ['POE'], powerLabel: 'PoE (802.3af) or 12V DC',
    specialties: { avoipRole: 'Encoder', avoipBandwidth: '1GbE' },
    summary: '5-Series surface mount 1GbE encoder with HDMI, USB-C, and stereo analog audio inputs, expansion Ethernet port, and field-upgradeable Dante/AES67 support.'
  },
  {
    id: 'vis-03', manufacturer: 'Visionary', model: 'E5100 Encoder', category: 'AVoIP',
    hdmiIn: 1, hdmiOut: 0, resolutionTier: '4K60_444', resolutionLabel: '4K/60 4:4:4 1GbE Encoder',
    transports: ['HDMI', 'AVoIP_1G'], usbKvm: ['USB_HOST_SWITCH'],
    audioProtocols: [], physicalAudio: ['ANALOG_4PLUS'],
    audioSummary: 'HDMI Embedded + Stereo Analog Audio Input',
    control: ['RS232', 'IR', 'CEC'], formFactor: 'SURFACE', rackUnits: 0, formLabel: 'Surface Mount Box',
    power: ['POE'], powerLabel: 'PoE (802.3af) or 12V DC',
    specialties: { avoipRole: 'Encoder', avoipBandwidth: '1GbE' },
    summary: '5-Series surface mount 1GbE encoder for 4K60 4:4:4 video and control featuring HDMI and stereo analog audio inputs.'
  },
  {
    id: 'vis-04', manufacturer: 'Visionary', model: 'E5000 Encoder', category: 'AVoIP',
    hdmiIn: 1, hdmiOut: 0, resolutionTier: '4K60_444', resolutionLabel: '4K/60 4:4:4 1GbE Core Encoder',
    transports: ['HDMI', 'AVoIP_1G'], usbKvm: [],
    audioProtocols: [], physicalAudio: [],
    audioSummary: 'HDMI Embedded Digital Audio Only',
    control: ['RS232', 'CEC'], formFactor: 'SURFACE', rackUnits: 0, formLabel: 'Surface Mount Box',
    power: ['POE'], powerLabel: 'PoE (802.3af)',
    specialties: { avoipRole: 'Encoder', avoipBandwidth: '1GbE' },
    summary: 'Streamlined 5-Series surface mount 1GbE encoder delivering 4K60 4:4:4 UHD video and IP control over Gigabit Ethernet from an HDMI input.'
  },
  {
    id: 'vis-05', manufacturer: 'Visionary', model: 'DuetE5-WP Encoder', category: 'AVoIP',
    hdmiIn: 1, hdmiOut: 0, resolutionTier: '4K60_444', resolutionLabel: '4K/60 4:4:4 Duet Wallplate Encoder',
    transports: ['HDMI', 'AVoIP_1G'], usbKvm: ['USB_HOST_SWITCH'],
    audioProtocols: ['Dante', 'AES67'], physicalAudio: ['ANALOG_4PLUS'],
    audioSummary: 'Native Dante / AES67 + Analog Audio Input',
    control: ['RS232', 'CEC'], formFactor: 'SURFACE', rackUnits: 0, formLabel: 'Wallplate Encoder',
    power: ['POE'], powerLabel: 'PoE (802.3af)',
    specialties: { avoipRole: 'Encoder', avoipBandwidth: '1GbE' },
    summary: 'Duet 5-Series wallplate 1GbE encoder for 4K60 4:4:4 video with HDMI, analog audio, USB, and RS-232 inputs plus native Dante/AES67.'
  },
  {
    id: 'vis-06', manufacturer: 'Visionary', model: 'DuetE5-WP-H Encoder', category: 'AVoIP',
    hdmiIn: 1, hdmiOut: 0, resolutionTier: '4K60_444', resolutionLabel: '4K/60 4:4:4 Duet HDMI Wallplate',
    transports: ['HDMI', 'AVoIP_1G'], usbKvm: [],
    audioProtocols: ['Dante', 'AES67'], physicalAudio: [],
    audioSummary: 'HDMI Embedded Audio + Native Dante / AES67 Stream',
    control: ['CEC'], formFactor: 'SURFACE', rackUnits: 0, formLabel: 'Wallplate Encoder',
    power: ['POE'], powerLabel: 'PoE (802.3af)',
    specialties: { avoipRole: 'Encoder', avoipBandwidth: '1GbE' },
    summary: 'Duet 5-Series HDMI-only wallplate 1GbE encoder for 4K60 4:4:4 video, native Dante/AES67 audio networking, and control.'
  },
  {
    id: 'vis-07', manufacturer: 'Visionary', model: 'DuetE5-WP-BT Encoder', category: 'AVoIP',
    hdmiIn: 1, hdmiOut: 0, resolutionTier: '4K60_444', resolutionLabel: '4K/60 4:4:4 Duet HDMI + Bluetooth Wallplate',
    transports: ['HDMI', 'AVoIP_1G'], usbKvm: [],
    audioProtocols: ['Dante', 'AES67'], physicalAudio: [],
    audioSummary: 'HDMI + Bluetooth Audio Input to Dante / AES67 Stream',
    control: ['CEC'], formFactor: 'SURFACE', rackUnits: 0, formLabel: 'Wallplate Encoder',
    power: ['POE'], powerLabel: 'PoE (802.3af)',
    specialties: { avoipRole: 'Encoder', avoipBandwidth: '1GbE' },
    summary: 'Duet 5-Series wallplate 1GbE encoder combining HDMI video input, wireless Bluetooth audio pairing, and native Dante/AES67 audio.'
  },
  {
    id: 'vis-08', manufacturer: 'Visionary', model: 'DuetE5-WP-C Encoder', category: 'AVoIP',
    hdmiIn: 1, hdmiOut: 0, resolutionTier: '4K60_444', resolutionLabel: '4K/60 4:4:4 Duet HDMI + USB-C Wallplate',
    transports: ['HDMI', 'USB-C', 'AVoIP_1G'], usbKvm: ['USB_HOST_SWITCH'],
    audioProtocols: ['Dante', 'AES67'], physicalAudio: [],
    audioSummary: 'HDMI / USB-C Audio + Native Dante / AES67 Stream',
    control: ['CEC'], formFactor: 'SURFACE', rackUnits: 0, formLabel: 'Wallplate Encoder',
    power: ['POE'], powerLabel: 'PoE (802.3af)',
    specialties: { avoipRole: 'Encoder', avoipBandwidth: '1GbE' },
    summary: 'Duet 5-Series dual-input wallplate 1GbE encoder with HDMI and USB-C inputs, 4K60 4:4:4 video, and native Dante/AES67 audio.'
  },
  {
    id: 'vis-09', manufacturer: 'Visionary', model: 'DuetE5-WP-C-BT Encoder', category: 'AVoIP',
    hdmiIn: 1, hdmiOut: 0, resolutionTier: '4K60_444', resolutionLabel: '4K/60 4:4:4 Duet HDMI + USB-C + BT Wallplate',
    transports: ['HDMI', 'USB-C', 'AVoIP_1G'], usbKvm: ['USB_HOST_SWITCH'],
    audioProtocols: ['Dante', 'AES67'], physicalAudio: [],
    audioSummary: 'HDMI, USB-C & Bluetooth Audio to Native Dante / AES67',
    control: ['CEC'], formFactor: 'SURFACE', rackUnits: 0, formLabel: 'Wallplate Encoder',
    power: ['POE'], powerLabel: 'PoE (802.3af)',
    specialties: { avoipRole: 'Encoder', avoipBandwidth: '1GbE' },
    summary: 'Full-featured Duet 5-Series wallplate 1GbE encoder with HDMI, USB-C, and Bluetooth audio inputs plus native Dante/AES67 networking.'
  },
  {
    id: 'vis-10', manufacturer: 'Visionary', model: 'E5-WP Encoder', category: 'AVoIP',
    hdmiIn: 1, hdmiOut: 0, resolutionTier: '4K60_444', resolutionLabel: '4K/60 4:4:4 5-Series Wallplate Encoder',
    transports: ['HDMI', 'AVoIP_1G'], usbKvm: ['USB_HOST_SWITCH'],
    audioProtocols: [], physicalAudio: ['ANALOG_4PLUS'],
    audioSummary: 'HDMI Embedded + Analog Audio Input',
    control: ['RS232', 'CEC'], formFactor: 'SURFACE', rackUnits: 0, formLabel: 'Wallplate Encoder',
    power: ['POE'], powerLabel: 'PoE (802.3af)',
    specialties: { avoipRole: 'Encoder', avoipBandwidth: '1GbE' },
    summary: '5-Series wallplate 1GbE encoder for 4K60 4:4:4 video and control with HDMI, analog audio, USB, and RS-232 inputs.'
  },
  {
    id: 'vis-11', manufacturer: 'Visionary', model: 'E5-WP-H Encoder', category: 'AVoIP',
    hdmiIn: 1, hdmiOut: 0, resolutionTier: '4K60_444', resolutionLabel: '4K/60 4:4:4 HDMI Wallplate Encoder',
    transports: ['HDMI', 'AVoIP_1G'], usbKvm: [],
    audioProtocols: [], physicalAudio: [],
    audioSummary: 'HDMI Embedded Digital Audio',
    control: ['CEC'], formFactor: 'SURFACE', rackUnits: 0, formLabel: 'Wallplate Encoder',
    power: ['POE'], powerLabel: 'PoE (802.3af)',
    specialties: { avoipRole: 'Encoder', avoipBandwidth: '1GbE' },
    summary: '5-Series wallplate 1GbE encoder for 4K60 4:4:4 video and control featuring a dedicated HDMI input.'
  },
  {
    id: 'vis-12', manufacturer: 'Visionary', model: 'E5-WP-BT Encoder', category: 'AVoIP',
    hdmiIn: 1, hdmiOut: 0, resolutionTier: '4K60_444', resolutionLabel: '4K/60 4:4:4 HDMI + Bluetooth Wallplate',
    transports: ['HDMI', 'AVoIP_1G'], usbKvm: [],
    audioProtocols: [], physicalAudio: [],
    audioSummary: 'HDMI Embedded + Wireless Bluetooth Audio Input',
    control: ['CEC'], formFactor: 'SURFACE', rackUnits: 0, formLabel: 'Wallplate Encoder',
    power: ['POE'], powerLabel: 'PoE (802.3af)',
    specialties: { avoipRole: 'Encoder', avoipBandwidth: '1GbE' },
    summary: '5-Series wallplate 1GbE encoder for 4K60 4:4:4 video and control with HDMI video and wireless Bluetooth audio inputs.'
  },
  {
    id: 'vis-13', manufacturer: 'Visionary', model: 'DuetD-5 Decoder', category: 'AVoIP',
    hdmiIn: 0, hdmiOut: 1, resolutionTier: '4K60_444', resolutionLabel: '4K/60 4:4:4 1GbE Duet Decoder',
    transports: ['HDMI', 'USB-C', 'AVoIP_1G'], usbKvm: ['USB_HOST_SWITCH'],
    audioProtocols: ['Dante', 'AES67'], physicalAudio: ['ANALOG_4PLUS'],
    audioSummary: 'Native Dante / AES67 + Stereo Analog Audio Output + Expansion Ethernet Port',
    control: ['RS232', 'IR', 'CEC'], formFactor: 'SURFACE', rackUnits: 0, formLabel: 'Surface Mount Box',
    power: ['POE'], powerLabel: 'PoE (802.3af) or 12V DC',
    specialties: { avoipRole: 'Decoder', avoipBandwidth: '1GbE' },
    summary: 'Duet 5-Series surface mount 1GbE decoder for 4K60 4:4:4 video with HDMI, USB-C, stereo analog audio outputs, native Dante/AES67, and expansion Ethernet port.'
  },
  {
    id: 'vis-14', manufacturer: 'Visionary', model: 'D5200 Decoder', category: 'AVoIP',
    hdmiIn: 0, hdmiOut: 1, resolutionTier: '4K60_444', resolutionLabel: '4K/60 4:4:4 1GbE Decoder',
    transports: ['HDMI', 'USB-C', 'AVoIP_1G'], usbKvm: ['USB_HOST_SWITCH'],
    audioProtocols: [], physicalAudio: ['ANALOG_4PLUS'],
    audioSummary: 'Stereo Analog Audio Output (Upgradeable to Dante / AES67)',
    control: ['RS232', 'IR', 'CEC'], formFactor: 'SURFACE', rackUnits: 0, formLabel: 'Surface Mount Box',
    power: ['POE'], powerLabel: 'PoE (802.3af) or 12V DC',
    specialties: { avoipRole: 'Decoder', avoipBandwidth: '1GbE' },
    summary: '5-Series surface mount 1GbE decoder with HDMI, USB-C, and stereo analog audio outputs, expansion Ethernet port, and upgradeable Dante/AES67.'
  },
  {
    id: 'vis-15', manufacturer: 'Visionary', model: 'D5100 Decoder', category: 'AVoIP',
    hdmiIn: 0, hdmiOut: 1, resolutionTier: '4K60_444', resolutionLabel: '4K/60 4:4:4 1GbE Decoder',
    transports: ['HDMI', 'AVoIP_1G'], usbKvm: ['USB_HOST_SWITCH'],
    audioProtocols: [], physicalAudio: ['ANALOG_4PLUS'],
    audioSummary: 'HDMI Embedded + Stereo Analog Audio Output',
    control: ['RS232', 'IR', 'CEC'], formFactor: 'SURFACE', rackUnits: 0, formLabel: 'Surface Mount Box',
    power: ['POE'], powerLabel: 'PoE (802.3af) or 12V DC',
    specialties: { avoipRole: 'Decoder', avoipBandwidth: '1GbE' },
    summary: '5-Series surface mount 1GbE decoder for 4K60 4:4:4 video and control featuring HDMI and stereo analog audio outputs.'
  },
  {
    id: 'vis-16', manufacturer: 'Visionary', model: 'D5000 Decoder', category: 'AVoIP',
    hdmiIn: 0, hdmiOut: 1, resolutionTier: '4K60_444', resolutionLabel: '4K/60 4:4:4 1GbE Core Decoder',
    transports: ['HDMI', 'AVoIP_1G'], usbKvm: [],
    audioProtocols: [], physicalAudio: [],
    audioSummary: 'HDMI Embedded Digital Audio Output',
    control: ['RS232', 'CEC'], formFactor: 'SURFACE', rackUnits: 0, formLabel: 'Surface Mount Box',
    power: ['POE'], powerLabel: 'PoE (802.3af)',
    specialties: { avoipRole: 'Decoder', avoipBandwidth: '1GbE' },
    summary: 'Cost-effective 5-Series surface mount 1GbE decoder delivering 4K60 4:4:4 UHD video and control over Gigabit Ethernet to an HDMI output.'
  },
  {
    id: 'vis-17', manufacturer: 'Visionary', model: 'DuetD5-WP Decoder', category: 'AVoIP',
    hdmiIn: 0, hdmiOut: 1, resolutionTier: '4K60_444', resolutionLabel: '4K/60 4:4:4 Duet Wallplate Decoder',
    transports: ['HDMI', 'AVoIP_1G'], usbKvm: [],
    audioProtocols: ['Dante', 'AES67'], physicalAudio: [],
    audioSummary: 'HDMI Embedded + Native Dante / AES67 Receive',
    control: ['CEC'], formFactor: 'SURFACE', rackUnits: 0, formLabel: 'Wallplate Decoder',
    power: ['POE'], powerLabel: 'PoE (802.3af)',
    specialties: { avoipRole: 'Decoder', avoipBandwidth: '1GbE' },
    summary: 'Duet 5-Series wallplate 1GbE decoder for 4K60 4:4:4 video, native Dante/AES67 audio networking, and control with HDMI output.'
  },
  {
    id: 'vis-18', manufacturer: 'Visionary', model: 'XB5 AVIP Conferencing Bridge', category: 'Wireless Presentation',
    hdmiIn: 0, hdmiOut: 0, resolutionTier: '4K60_444', resolutionLabel: 'AV-over-IP USB-C BYOM Conferencing Bridge',
    transports: ['USB-C', 'AVoIP_1G'], usbKvm: ['USB_HOST_SWITCH', 'USB_3', 'USB_AUDIO', 'USB_C_PD'],
    audioProtocols: ['Dante', 'AES67', 'USB_Audio'], physicalAudio: [],
    audioSummary: 'Bridges Networked AVoIP Cameras & Dante/AES67 Audio to USB-C Soft-Codec',
    control: [], formFactor: 'SURFACE', rackUnits: 0, formLabel: 'Table / Under-Table BYOM Hub',
    power: ['INTERNAL_AC'], powerLabel: '100W USB-C Power Delivery Charging',
    specialties: { maxParticipants: 1, nativeCast: 'Single USB-C Cable BYOM Soft-Codec Integration' },
    summary: 'AV-over-IP conferencing bridge providing single USB-C cable connection with 100W charging, reliable wired networking, and BYOM soft-codec integration.'
  },
  {
    id: 'vis-19', manufacturer: 'Visionary', model: 'MV5 IP Multiviewer', category: 'Matrix Switchers',
    hdmiIn: 0, hdmiOut: 1, resolutionTier: '4K60_444', resolutionLabel: '1RU 4-Stream IP Multiviewer (Quad / PiP / Custom)',
    transports: ['HDMI', 'AVoIP_1G'], usbKvm: [],
    audioProtocols: [], physicalAudio: [],
    audioSummary: 'Selectable Stream Audio Follow / HDMI & IP Output',
    control: ['RS232'], formFactor: '1RU', rackUnits: 1, formLabel: '1RU Full Rack',
    power: ['INTERNAL_AC'], powerLabel: 'Internal 100-240V AC',
    specialties: { seamless: true, multiview: true, hdcp23: true },
    summary: '1RU rackmount IP multiviewer allowing scaling and multi-windowing (Quad, Full, PiP, Custom) across 4 Gigabit Ethernet AVoIP inputs to HDMI and GbE outputs.'
  },

  // ==================== LOGITECH (9 Units) ====================
  {
    id: 'log-01', manufacturer: 'Logitech', model: 'Rally Bar', category: 'PTZ Cameras',
    hdmiIn: 1, hdmiOut: 2, resolutionTier: '4K60_420', resolutionLabel: '4K/30 All-in-One PTZ Conferencing Bar',
    transports: ['HDMI'], usbKvm: ['USB_3', 'USB_AUDIO'],
    audioProtocols: ['USB_Audio'], physicalAudio: ['AEC', 'ANALOG_4PLUS'],
    audioSummary: '6-Mic Beamforming Array w/ RightSound AEC + Dual 70mm Speakers + Mic Pod Expansion',
    control: ['CEC'], formFactor: 'SURFACE', rackUnits: 0, formLabel: 'Wall / Display-Mount Conferencing Bar',
    power: ['INTERNAL_AC'], powerLabel: 'Internal 100-240V AC',
    specialties: { opticalZoom: 5, ndiSupport: false, sdiSupport: false, autoTracking: true },
    summary: 'All-in-one motorized 4K PTZ conferencing bar (15x HD / 5x optical zoom) with AI viewfinder auto-framing, dual HDMI out, HDMI ingest, and CollabOS.'
  },
  {
    id: 'log-02', manufacturer: 'Logitech', model: 'Rally Bar Mini', category: 'PTZ Cameras',
    hdmiIn: 1, hdmiOut: 2, resolutionTier: '4K60_420', resolutionLabel: '4K/30 Compact Conferencing Videobar',
    transports: ['HDMI'], usbKvm: ['USB_3', 'USB_AUDIO'],
    audioProtocols: ['USB_Audio'], physicalAudio: ['AEC', 'ANALOG_4PLUS'],
    audioSummary: '6-Mic Beamforming Array w/ AEC + Woofer & Dual Tweeters + Mic Pod Support',
    control: ['CEC'], formFactor: 'SURFACE', rackUnits: 0, formLabel: 'Wall / Display-Mount Compact Bar',
    power: ['INTERNAL_AC'], powerLabel: 'Internal 100-240V AC',
    specialties: { opticalZoom: 4, ndiSupport: false, sdiSupport: false, autoTracking: true },
    summary: 'Compact all-in-one 4K conferencing bar for small-to-medium rooms with 120° FOV, AI RightSight auto-framing, dual HDMI out, and HDMI content ingest.'
  },
  {
    id: 'log-03', manufacturer: 'Logitech', model: 'Rally Bar Huddle', category: 'PTZ Cameras',
    hdmiIn: 1, hdmiOut: 1, resolutionTier: '4K60_420', resolutionLabel: '4K/30 Huddle Room Conferencing Bar',
    transports: ['HDMI'], usbKvm: ['USB_3', 'USB_AUDIO'],
    audioProtocols: ['USB_Audio'], physicalAudio: ['AEC'],
    audioSummary: '6-Mic Beamforming Array w/ AEC + Integrated Full-Range Speaker',
    control: ['CEC'], formFactor: 'SURFACE', rackUnits: 0, formLabel: 'Display / Wall-Mount Huddle Bar',
    power: ['INTERNAL_AC'], powerLabel: 'External 19V DC PSU',
    specialties: { opticalZoom: 4, ndiSupport: false, sdiSupport: false, autoTracking: true },
    summary: 'All-in-one 4K huddle room appliance and USB videobar with 120° wide-angle lens, AI framing, HDMI ingest, and CollabOS.'
  },
  {
    id: 'log-04', manufacturer: 'Logitech', model: 'Rally Camera', category: 'PTZ Cameras',
    hdmiIn: 0, hdmiOut: 0, resolutionTier: '4K60_420', resolutionLabel: '4K/30 15x HD PTZ Conference Camera',
    transports: [], usbKvm: ['USB_3'],
    audioProtocols: [], physicalAudio: [],
    audioSummary: 'Video-Only USB 3.0 UVC Camera (Pairs w/ External DSP/Audio)',
    control: [], formFactor: 'CEILING_PTZ', rackUnits: 0, formLabel: 'Wall / Ceiling / Display Mount',
    power: ['INTERNAL_AC'], powerLabel: 'External AC / Display Hub Power',
    specialties: { opticalZoom: 15, ndiSupport: false, sdiSupport: false, autoTracking: true },
    summary: 'Standalone 4K Ultra-HD PTZ conferencing camera with 15x HD zoom, 90° diagonal FOV, RightSight auto-framing, and USB 3.0 output.'
  },
  {
    id: 'log-05', manufacturer: 'Logitech', model: 'Rally Plus System', category: 'PTZ Cameras',
    hdmiIn: 2, hdmiOut: 2, resolutionTier: '4K60_420', resolutionLabel: '4K/30 Modular Dual-Speaker/Mic PTZ System',
    transports: ['HDMI'], usbKvm: ['USB_3', 'USB_AUDIO'],
    audioProtocols: ['USB_Audio'], physicalAudio: ['AEC', 'ANALOG_4PLUS'],
    audioSummary: '2x Rally Mic Pods (Expandable to 7) + Dual Speakers + Table/Display Hubs w/ AEC',
    control: ['CEC'], formFactor: 'SURFACE', rackUnits: 0, formLabel: 'Modular PTZ + Table & Display Hubs',
    power: ['INTERNAL_AC'], powerLabel: 'Dual Table/Display Hub AC PSUs',
    specialties: { opticalZoom: 15, ndiSupport: false, sdiSupport: false, autoTracking: true },
    summary: 'Modular large-room 4K PTZ conferencing system combining Rally Camera, dual speakers, dual beamforming mic pods, and Table/Display Hubs.'
  },
  {
    id: 'log-06', manufacturer: 'Logitech', model: 'Sight Tabletop Camera', category: 'PTZ Cameras',
    hdmiIn: 0, hdmiOut: 0, resolutionTier: '4K60_420', resolutionLabel: '4K Dual-Lens 315° Tabletop Companion Camera',
    transports: [], usbKvm: ['USB_3', 'USB_AUDIO'],
    audioProtocols: ['USB_Audio'], physicalAudio: ['AEC'],
    audioSummary: '7-Mic Beamforming Array w/ Direction-of-Arrival Voice Tracking',
    control: [], formFactor: 'SURFACE', rackUnits: 0, formLabel: 'Center-of-Table / Grommet Mount',
    power: ['POE'], powerLabel: 'PoE+ (802.3at) via Rally Mic Pod / Dongle',
    specialties: { opticalZoom: 1, ndiSupport: false, sdiSupport: false, autoTracking: true },
    summary: 'AI-powered center-of-table dual-camera system providing 315° eye-level active speaker framing synchronized with Rally Bar or Rally Bar Mini.'
  },
  {
    id: 'log-07', manufacturer: 'Logitech', model: 'MeetUp 2', category: 'PTZ Cameras',
    hdmiIn: 0, hdmiOut: 1, resolutionTier: '4K60_420', resolutionLabel: '4K/30 AI USB-C Conferencing Camera',
    transports: ['HDMI', 'USB-C'], usbKvm: ['USB_3', 'USB_AUDIO'],
    audioProtocols: ['USB_Audio'], physicalAudio: ['AEC'],
    audioSummary: '6-Mic Beamforming Array w/ RightSound 2 AI Noise Suppression + Speaker',
    control: [], formFactor: 'SURFACE', rackUnits: 0, formLabel: 'Display / Wall-Mount USB Bar',
    power: ['INTERNAL_AC'], powerLabel: 'External 12V DC PSU',
    specialties: { opticalZoom: 4, ndiSupport: false, sdiSupport: false, autoTracking: true },
    summary: 'Next-gen 4K AI-enabled USB conferencing bar for huddle and small rooms featuring RightSight 2 framing, USB-C DP Alt-Mode, and HDMI out.'
  },
  {
    id: 'log-08', manufacturer: 'Logitech', model: 'RoomMate', category: 'Control Processors',
    hdmiIn: 1, hdmiOut: 2, resolutionTier: '4K60_420', resolutionLabel: 'CollabOS Room Appliance Compute Engine',
    transports: ['HDMI'], usbKvm: ['USB_3', 'USB_AUDIO'],
    audioProtocols: ['USB_Audio'], physicalAudio: [],
    audioSummary: 'Connects USB / Dante DSPs & Conferencing Cameras to Teams/Zoom Rooms',
    control: ['CEC'], formFactor: 'SURFACE', rackUnits: 0, formLabel: 'Compact VESA / Behind-Display / Rack',
    power: ['INTERNAL_AC'], powerLabel: 'External 19V DC PSU',
    specialties: { serialPorts: 0, relayPorts: 0, controlSubnet: false },
    summary: 'Dedicated CollabOS computing appliance that turns modular conferencing cameras and pro audio DSPs into a Teams Rooms or Zoom Rooms appliance.'
  },
  {
    id: 'log-09', manufacturer: 'Logitech', model: 'Swytch', category: 'Wireless Presentation',
    hdmiIn: 1, hdmiOut: 1, resolutionTier: '4K60_420', resolutionLabel: '4K/60 Single-Cable BYOM Room Switcher',
    transports: ['HDMI', 'USB-C'], usbKvm: ['USB_HOST_SWITCH', 'USB_3', 'USB_AUDIO', 'USB_C_PD'],
    audioProtocols: ['USB_Audio'], physicalAudio: [],
    audioSummary: 'Switches Room USB Camera, DSP & Display to Visiting Laptop',
    control: [], formFactor: 'SURFACE', rackUnits: 0, formLabel: 'Under-Table Hub + Table Cable',
    power: ['INTERNAL_AC'], powerLabel: 'External 100-240V AC (60W USB-C PD)',
    specialties: { maxParticipants: 1, nativeCast: 'Single-Cable USB-C / USB-A BYOM Link' },
    summary: 'Universal BYOM room switcher connecting any laptop via USB-C (60W PD) or USB-A to the room display, PTZ camera, and conferencing audio system.'
  }
];

// Room equipment. Group only models sharing the listed attributes.
// IDs derive from brand + model, never array position. Preserve IDs on renames.
const sources = {
  JBL:'jblpro.com', 'Q-SYS':'www.qsys.com', Biamp:'www.biamp.com', Extron:'www.extron.com',
  'Bose Professional':'boseprofessional.com', AtlasIED:'www.atlasied.com', Yamaha:'usa.yamaha.com',
  Shure:'www.shure.com', Sennheiser:'www.sennheiser.com', 'Audio-Technica':'www.audio-technica.com',
  Icron:'www.icron.com', Crestron:'www.crestron.com', INOGENI:'inogeni.com', ATEN:'www.aten.com',
  Logitech:'www.logitech.com', Poly:'www.hp.com', Cisco:'www.cisco.com', Neat:'neat.no',
  Yealink:'www.yealink.com', AVer:'www.aver.com', Barco:'www.barco.com', Jabra:'www.jabra.com',
  'StarTech.com':'www.startech.com', Vaddio:'www.legrandav.com', Kramer:'www.kramerav.com'
};

function addRoomGear(category, manufacturer, models, kind, connection, specs = {}) {
  for (const model of models.split('|')) {
    const id = 'room-' + (manufacturer + '-' + model).toLowerCase().replace(/[^a-z0-9]+/g,'-');
    const audioProtocols = ['Dante','AVB','AES67'].filter(p => connection.includes(p) || model.includes(p));
    const usbKvm = connection.includes('USB 3') ? ['USB_3'] : [];
    if (kind === 'Host switch') usbKvm.push('USB_HOST_SWITCH');
    const power = connection.includes('PoE') ? ['POE'] : [];
    const detail = [kind, connection, specs.distanceM && specs.distanceM + ' m', specs.medium].filter(Boolean);
    AV_EQUIPMENT_DB.push({
      id, manufacturer, model, category, hdmiIn:null, hdmiOut:null, resolutionTier:'',
      resolutionLabel:kind, transports:[], usbKvm, audioProtocols, physicalAudio:[],
      audioSummary:connection, control:[], formFactor:'', rackUnits:null, formLabel:kind,
      power, powerLabel:power.length ? 'PoE' : 'Unlisted',
      specialties:{kind, connection, ...specs}, summary:detail.join(' · ')
    });
  }
}

const speaker = (...args) => addRoomGear('Speakers', ...args);
const line = '70V / 100V';
speaker('JBL','Control 24CT|Control 24CT Micro|Control 26CT|Control 16C/T|Control 14C/T|Control 12C/T|Control 18C/T|Control 47C/T|Control 47LP|Control 47HC|Control 45C/T','Ceiling',line);
speaker('JBL','Control 24C|Control 26C|Control 42C','Ceiling','Low impedance');
speaker('JBL','Control 23-1|Control 25-1|Control 28-1|Control 30|Control 31|Control 29AV-1','Surface',line);
speaker('JBL','Control 62P','Pendant','Low impedance');
speaker('JBL','Control 65P/T|Control 67P/T|Control 67HC/T','Pendant',line);
speaker('JBL','Control 60PS/T|Control 40CS/T','Subwoofer',line);
speaker('Q-SYS','AD-C4T|AD-C6T|AD-C4T-LP|AD-C6T-LP|AD-C820|AC-C4T|AC-C6T|AC-C8T','Ceiling',line);
speaker('Q-SYS','AD-S4T|AD-S6T|AD-S8T|AD-S10T|AC-S4T|AC-S6T','Surface',line);
speaker('Q-SYS','AD-P4T|AD-P6T','Pendant',line);
speaker('Q-SYS','AD-P.SUB|AD-C.SUB','Subwoofer',line);
speaker('Biamp','Desono C-IC6','Ceiling','Low impedance');
speaker('Biamp','Desono DX-IC4|Desono DX-IC6|Desono DX-IC8|Desono DX-IC10|Desono DX-IC6LP','Ceiling',line);
speaker('Biamp','Desono EX-S6|Desono EX-S8|Desono EX-S10','Surface',line);
speaker('Biamp','Desono P6','Pendant',line);
speaker('Extron','SF 26CT|SF 26CT LP|SF 3CT LP|FF 220T|FF 120T|CS 26T|CS 3T','Ceiling',line);
speaker('Extron','SF 8CT SUB','Subwoofer',line);
speaker('Extron','SM 26T|SM 28T|SM 3T','Surface',line);
speaker('Extron','SF 26PT|SF 3PT','Pendant',line);
speaker('Bose Professional','FreeSpace FS2C|FreeSpace FS4CE|DesignMax DM2C-LP|DesignMax DM3C|DesignMax DM5C|DesignMax DM6C|DesignMax DM8C','Ceiling',line);
speaker('Bose Professional','FreeSpace FS2SE|FreeSpace FS4SE|DesignMax DM3SE|DesignMax DM5SE|DesignMax DM6SE|DesignMax DM8S','Surface',line);
speaker('Bose Professional','FreeSpace FS2P|DesignMax DM3P|DesignMax DM5P|DesignMax DM6PE','Pendant',line);
speaker('Yamaha','VXC2F|VXC3F|VXC5F|VXC4|VXC6|VXC8','Ceiling',line);
speaker('Yamaha','VXS5|VXS8|VXS3FT','Surface',line);
speaker('Yamaha','VXS1ML','Surface','Low impedance');
speaker('JBL','Control 25AV|Control 28T-60|Control 25T|Control 23T','Surface',line);
speaker('Yamaha','VXS10ST|VXC8S','Subwoofer',line);

const mic = (...args) => addRoomGear('Microphones', ...args);
const networkMic = 'Dante / PoE';
mic('Shure','MXA910|MXA902','Ceiling array',networkMic);
mic('Shure','MXA310','Table array',networkMic);
mic('Shure','MXA710-2FT','Linear array',networkMic);
mic('Shure','MX412/C|MX412/S|MX418/C|MX418/S|MX412D/C|MX418D/C|MX412SE/C|MX418SE/C|MX412S/C|MX418S/C','Gooseneck','Analog');
mic('Shure','MX391/C|MX391/O|MX391/S|MX392/C|MX393/C|MX393/O|MX393/S|MX395AL/C|MX395AL/O|MX396/C-DUAL|MX396/C-TRI|MX396/C-TRI-360','Boundary','Analog');
mic('Shure','MX202B/C|MX202W/C|MX202B/S|MX202W/S','Hanging','Analog');
mic('Shure','SM58|SM57|Beta 58A|Beta 87A|SM86|SM87A|PGA48|PGA58|KSM8|KSM9','Handheld','Analog');
mic('Shure','WL185|WL184|WL183|WL185m|WL184m|WL183m|MX150|MX153|SM93','Wearable','Bodypack input');
mic('Shure','ULXD4|SLXD4|QLXD4|AD4D|ULXD4D|ULXD4Q|AD4Q','Wireless receiver','Wireless RF');
mic('Shure','ULXD1|QLXD1|SLXD1|AD1|ADX1|ADX1M|ULXD2/SM58|QLXD2/SM58|SLXD2/SM58|AD2/SM58','Wireless transmitter','Wireless RF');
mic('Sennheiser','TeamConnect Ceiling 2|TeamConnect Ceiling Medium','Ceiling array',networkMic);
mic('Sennheiser','MEB 114|MEB 114-S|MEB 102|MEB 104','Boundary','Analog');
mic('Sennheiser','e 835|e 845|e 865|e 935|e 945|e 965','Handheld','Analog');
mic('Sennheiser','EW-D EM|EW-DX EM 2|EW-DX EM 2 Dante|EW-DX EM 4 Dante|EM 100 G4|EM 300-500 G4','Wireless receiver','Wireless RF');
mic('Sennheiser','EW-D SK|EW-D SKM-S|EW-DX SK|EW-DX SKM|SK 100 G4|SKM 100 G4','Wireless transmitter','Wireless RF');
mic('Audio-Technica','ATND1061DAN','Ceiling array',networkMic);
mic('Audio-Technica','U851R|U841R|U891RC','Boundary','Analog');
mic('Audio-Technica','U857QL|U857Q|U859QL|U859Q','Gooseneck','Analog');
mic('Biamp','Parlé TCM-1|Parlé TCM-X','Ceiling array','AVB / PoE');
mic('Biamp','Parlé TTM-X','Table array','AVB / PoE');
mic('Yamaha','RM-CG','Ceiling array',networkMic);
mic('Yamaha','RM-TT','Table array',networkMic);

const usb = (...args) => addRoomGear('USB Extension & Switching', ...args);
function extend(brand, models, version, medium, distanceM) {
  usb(brand, models, 'Extender', version, {medium, distanceM});
}
extend('Icron','Ranger 2301|Ranger 2304|Ranger 2312|Ranger 2314|Ranger 2304GE-LAN','USB 2.0','Copper',100);

extend('Icron','Ranger 2224','USB 2.0','Multimode fiber',500);
extend('Icron','Ranger 2244','USB 2.0','Single-mode fiber',10000);
extend('Icron','Raven 3104|Raven 3104 Pro','USB 3.2','Copper',100);
extend('Icron','Raven 3124','USB 3.2','Multimode fiber',200);
extend('Icron','Spectra 3022','USB 3.0','Multimode fiber',100);
extend('Icron','Spectra 3044','USB 3.0','Multimode fiber',100);
extend('Extron','USB Extender Plus T|USB Extender Plus R|USB Extender Plus D T|USB Extender Plus AAP T','USB 2.0','Copper',100);


extend('ATEN','UCE260','USB 2.0','Copper',60);
extend('ATEN','UEH4002','USB 2.0','Copper',100);
extend('ATEN','UEH4102','USB 2.0','Copper',100);

extend('ATEN','UCE3250','USB 2.0','Copper',50);
extend('ATEN','UE350A','USB 3.0','Active cable',5);
extend('ATEN','UE3310','USB 3.2','Active cable',10);
extend('ATEN','UE3315','USB 3.2','Active cable',15);
extend('StarTech.com','USB2001EXT2|USB2004EXT2','USB 2.0','Copper',100);
extend('StarTech.com','USB2004EXTV','USB 2.0','Copper',50);
usb('Extron','SW2 USB|SW4 USB','Host switch','USB 2.0');
usb('Extron','SW2 USB Pro','Host switch','USB 3.2');
usb('ATEN','US224|US424|US221A|US421A','Host switch','USB 2.0');
usb('ATEN','US234|US434|US3324|US3344I','Host switch','USB 3.0');
usb('INOGENI','TOGGLE|TOGGLE MAX|TOGGLE ROOMS','Host switch','USB 3.0');
usb('INOGENI','CAM300|CAM230|SHARE2|SHARE2U','Video bridge','USB 3.0');
usb('INOGENI','4K2USB3|HD2USB3|SDI2USB3|4KX-PLUS|4KXUSB3','Capture bridge','USB 3.0');

extend('ATEN','UE2120|UE2120H','USB 2.0','Active cable',12);
extend('ATEN','UE250','USB 2.0','Active cable',5);
extend('StarTech.com','USB2AAEXT5M','USB 2.0','Active cable',5);
extend('StarTech.com','USB2AAEXT10M','USB 2.0','Active cable',10);
extend('StarTech.com','USB3AAEXT5M','USB 3.0','Active cable',5);
extend('StarTech.com','USB3AAEXT10M','USB 3.0','Active cable',10);
usb('ATEN','CAMLIVE UC3020|CAMLIVE+ UC3021','Capture bridge','USB 3.0');
usb('ATEN','US3342|US3311','Host switch','USB-C');
const room = (...args) => addRoomGear('Conferencing', ...args);
room('Poly','Studio X30|Studio X50|Studio X52|Studio X70|Studio X72|Studio X32','Video bar','Room appliance');
room('Poly','Studio|Studio R30|Studio V52|Studio V72|Studio V12','Video bar','USB BYOD');
room('Poly','G7500|Studio G62','Room codec','Room appliance');
room('Poly','TC8|TC10','Touch controller','Network');
room('Neat','Bar|Bar Pro|Bar Gen 2','Video bar','Room appliance');
room('Neat','Board|Board 50|Board Pro','Interactive board','Room appliance');
room('Neat','Pad','Touch controller','Network');
room('Cisco','Room Bar|Room Bar Pro|Webex Room Kit Mini|Webex Room Kit','Video bar','Room appliance');
room('Cisco','Codec Plus|Codec Pro|Codec EQ|Room Kit EQ|Room Kit Plus|Room Kit Pro','Room codec','Room appliance');
room('Cisco','Board Pro 55|Board Pro 75|Board Pro G2 55|Board Pro G2 75','Interactive board','Room appliance');
room('Cisco','Room Navigator','Touch controller','Network');
room('Cisco','Desk Mini|Desk|Desk Pro','Desktop endpoint','Room appliance');
room('Logitech','MeetUp|ConferenceCam Connect|GROUP|BCC950','USB system','USB BYOD');
room('Logitech','Tap','Touch controller','USB');
room('Logitech','Tap IP','Touch controller','Network');
room('Yealink','MeetingBar A10|MeetingBar A20|MeetingBar A30|MeetingBar A40|MeetingBar A50','Video bar','Room appliance');
room('Yealink','UVC34|UVC40|UVC40 E2','Video bar','USB BYOD');
room('Yealink','CTP18|CTP25','Touch controller','Network');
room('Jabra','PanaCast 50','Video bar','USB BYOD');
room('Jabra','PanaCast 50 Video Bar System','Video bar','Room appliance');
room('AVer','VB130|VB342 Pro|VB342+','Video bar','USB BYOD');
room('Barco','ClickShare Bar Core|ClickShare Bar Pro','Video bar','Wireless BYOD');
room('Bose Professional','Videobar VB1|Videobar VB-S','Video bar','USB BYOD');

// Retain the original BOM identifiers and richer specs for existing hardware.
function regroup(ids, category, kind, connection) {
  for (const id of ids.split(' ')) {
    const item = AV_EQUIPMENT_DB.find(i => i.id === id);
    item.category = category;
    Object.assign(item.specialties, {kind, connection});
    if (category === 'USB Extension & Switching') {
      if (item.hdmiIn === 0 && item.hdmiOut === 0) item.resolutionTier = '';
      if (kind === 'Extender') item.usbKvm = item.usbKvm.filter(tag => tag !== 'USB_HOST_SWITCH');
      delete item.specialties.avoipRole;
      delete item.specialties.avoipBandwidth;
    }
  }
}
regroup('shu-04','Microphones','Ceiling array',networkMic);
regroup('shu-05','Microphones','Linear array',networkMic);
regroup('shu-06 shu-07','Microphones','Wireless system','Wireless RF');
regroup('cre-71 cre-73 cre-93 cre-94 cre-95','USB Extension & Switching','Extender','USB 2.0');
regroup('cre-72','USB Extension & Switching','Extender','USB 3.2');
regroup('ext-116','USB Extension & Switching','Host switch','USB 3.2');
regroup('log-01 log-02 log-03','Conferencing','Video bar','Room appliance');
regroup('log-07 ave-14','Conferencing','Video bar','USB BYOD');
regroup('log-05','Conferencing','USB system','USB BYOD');
regroup('log-08','Conferencing','Room codec','Room appliance');

// Installation equipment. Keep unlisted values distinct from zero.
// Model patterns below are limited to the listed sizes for each series.
Object.assign(sources, {Samsung:'www.samsung.com', LG:'www.lg.com', Sony:'pro.sony',
  Epson:'epson.com', Panasonic:'docs.connect.panasonic.com', NEC:'www.sharpnecdisplays.us',
  APC:'www.apc.com', Furman:'furmanpower.com', Atlona:'atlona.com', 'AVPro Edge':'www.avproglobal.com'});

function installGear(category, manufacturer, model, kind, connection, specs, fields = {}) {
  addRoomGear(category, manufacturer, model, kind, connection, specs);
  const item = AV_EQUIPMENT_DB.at(-1);
  Object.assign(item, fields);
  item.installation = {
    'Commercial Displays':'Check mounting pattern, orientation and daily operating hours.',
    'Projectors':'Confirm lens and throw distance for the screen size.',
    'Video Extenders':'Confirm paired endpoints, cable grade and reach at your resolution.',
    'Power Management':'Check mains voltage, plug type and load in watts.'
  }[category];
  item.summary = [kind, connection, specs.screenInches && specs.screenInches+' inch',
    specs.brightnessNits && specs.brightnessNits+' nits', specs.dutyCycle,
    specs.lumens && specs.lumens+' lumens', specs.distanceM && specs.distanceM+' m maximum',
    specs.outlets && specs.outlets+' outlets', specs.capacityVA && specs.capacityVA+' VA',
    item.rackUnits != null && item.rackUnits+' RU'].filter(Boolean).join(' · ');
  item.resolutionLabel = item.summary;
}

function displays(brand, pattern, sizes, brightnessNits, dutyCycle) {
  for (const screenInches of sizes) {
    installGear('Commercial Displays', brand, pattern.replace('#',screenInches), 'Commercial display', '4K UHD',
      {screenInches, brightnessNits, dutyCycle}, {transports:['HDMI'],rackUnits:0});
  }
}
const standardSizes = [43,50,55,65,75,85];
displays('Samsung','QB#C',standardSizes,350,'16/7');
displays('Samsung','QM#C',standardSizes,500,'24/7');
displays('Samsung','QH#C',standardSizes,700,'24/7');
displays('Samsung','QB#B',standardSizes,350,'16/7');
displays('Samsung','QM#B',standardSizes,500,'24/7');
displays('Samsung','QH#B',[43,50,55,65,75],700,'24/7');
displays('Sony','FW-#BZ30L',standardSizes,440,'24/7');
displays('Sony','FW-#BZ35L',[55,65,75],550,'24/7');
displays('Sony','FW-#BZ40L',[55,65,75,85],700,'24/7');
displays('Sony','FW-#BZ50L',[98],780,'24/7');
displays('LG','#UL3J-E',[43,50,55,65,75,86],null,'16/7');
displays('LG','#UH5J-H',[43,49,55,65,75,86],500,'24/7');
displays('LG','#UH5N-E',[43,49,55,65,75,86],500,'24/7');
displays('NEC','M#1',[43,50,55,65,75,86,98],500,'24/7');
displays('NEC','P#5',[43,49,55],700,'24/7');

function projectors(brand, resolution, models) {
  for (const [model, lumens] of Object.entries(models)) {
    installGear('Projectors',brand,model,'Laser projector',resolution,{lumens},
      {transports:['HDMI'],rackUnits:0});
  }
}
projectors('Epson','WUXGA',{
  'PowerLite L520U':5200,'PowerLite L530U':5200,'PowerLite L630U':6200,
  'PowerLite L630SU':6200,'PowerLite L730U':7000,'PowerLite L735U':7000,
  'PowerLite L210U':4500
});
projectors('Epson','WUXGA with 4K enhancement',{
  'EB-PU1006W':6000,'EB-PU1007W':7000,'EB-PU1008W':8500,'EB-PU2010B':10000,
  'EB-PU2010W':10000,'EB-PU2113W':13000,'EB-PU2116W':16000,'EB-PU2120W':20000,
  'EB-PU2213B':13000,'EB-PU2216B':16000,'EB-PU2220B':20000
});
projectors('Panasonic','WUXGA',{
  'PT-VMZ51':5200,'PT-VMZ61':6200,'PT-VMZ71':7000,'PT-VMZ50':5000,'PT-VMZ60':6000,
  'PT-RZ690':6000,'PT-RZ790':7000,'PT-RZ890':8000,'PT-RZ990':9400
});
projectors('Sony','WUXGA',{
  'VPL-PHZ50':5000,'VPL-PHZ60':6000,'VPL-PHZ51':5300,'VPL-PHZ61':6400,
  'VPL-FHZ80':6000,'VPL-FHZ85':7300,'VPL-FHZ91':9000,'VPL-FHZ101':10000,'VPL-FHZ131':13000
});

// Distances are maximum link lengths. Resolution, cable grade and paired endpoints matter.
function links(brand, connection, kind, distanceM, models) {
  for (const model of models.split('|')) {
    installGear('Video Extenders',brand,model,kind,connection,{distanceM},
      {transports:connection === 'HDBaseT' ? ['HDMI','HDBaseT'] : ['HDMI']});
  }
}
for (const [suffix, meters] of [['230',70],['330',100]]) {
  links('Extron','DTP','Transmitter',meters,'DTP HDMI 4K '+suffix+' Tx');
  links('Extron','DTP','Receiver',meters,'DTP HDMI 4K '+suffix+' Rx');
  links('Extron','DTP','Transmitter',meters,'DTP T HWP 4K '+suffix+' D|DTP T UWP 4K '+suffix+' D');
}
links('Extron','DTP2','Transmitter',100,'DTP2 T 211|DTP2 T 212 D');
links('Extron','DTP2','Receiver',100,'DTP2 R 212');
links('Atlona','HDBaseT','Transmitter',100,'AT-UHD-EX-100CE-TX|AT-OME-EX-TX|AT-OME-EX-TX-WP|AT-OME-ST31A|AT-OME-SW21-TX-WPC|AT-OME-MS42');
links('Atlona','HDBaseT','Receiver',100,'AT-UHD-EX-100CE-RX|AT-OME-EX-RX|AT-OME-RX21|AT-OME-SR21|AT-OME-SR21A');
links('Atlona','HDBaseT','Kit',100,'AT-UHD-EX-100CE-KIT|AT-OME-EX-KIT|AT-OME-EX-WP-KIT|AT-HDR-EX-100CEA-KIT');
links('Atlona','HDBaseT','Kit',70,'AT-UHD-EX-70-KIT|AT-UHD-EX-70C-KIT|AT-HDR-EX-70C-KIT');
links('Kramer','HDBaseT','Transmitter',null,'TP-580T|TP-580TXR|TP-590TXR');
links('Kramer','HDBaseT','Receiver',null,'TP-580R|TP-580RXR|TP-590RXR');
links('Kramer','HDBaseT','Transmitter',null,'TP-780T|TP-780TXR');
links('Kramer','HDBaseT','Receiver',null,'TP-780R|TP-780RXR');
links('ATEN','HDBaseT','Kit',100,'VE812|VE813A|VE814A');
links('ATEN','HDMI over Cat','Kit',60,'VE800A|VE810');
links('ATEN','HDMI over Cat','Kit',40,'VE803');
links('ATEN','Optical fiber','Kit',600,'VE882');
links('ATEN','Optical fiber','Kit',20000,'VE892');
links('AVPro Edge','HDBaseT','Kit',100,'AC-EX100-444-KIT');
links('AVPro Edge','HDBaseT','Kit',70,'AC-EX70-444-KIT|AC-EX70-UHD-KIT');

links('ATEN','HDBaseT','Kit',70,'VE801|VE802|VE1830');
links('ATEN','HDBaseT','Receiver',100,'VE816R');
links('ATEN','HDBaseT','Transmitter',null,'VE1801EUT|VE1801UST|VE2812AT|VE2812AUST|VE3912T');
links('ATEN','HDBaseT','Receiver',null,'VE2812R|VE1812R');
links('ATEN','HDBaseT','Transmitter',null,'VE1812T');

// APC rack heights and PDU outlet counts from netbox-community/devicetype-library/device-types/APC.
// VA is apparent power, not usable watts. Do not infer runtime or regional mains compatibility.
const rackPower = [
  ['AP7900B', 1, 8],
  ['AP7901B', 1, 8],
  ['AP7902', 2, 16],
  ['AP7911', 2, 16],
  ['AP7920', 1, 8],
  ['AP7921', 1, 8],
  ['AP7921B', 1, 8],
  ['AP7922B', 2, 16],
  ['AP7930', 0, 24],
  ['AP7941', 0, 24],
  ['AP7950B', 0, 16],
  ['AP7951', 0, 24],
  ['AP7953', 0, 24],
  ['AP7954', 0, 24],
  ['AP8932', 0, 24],
  ['AP8941', 0, 24],
  ['AP8953', 0, 24],
  ['AP8958', 0, 8],
  ['AP8959', 0, 24],
  ['AP8959EU3', 0, 24],
  ['AP8959NA3', 0, 24],
  ['AP8965', 0, 24],
  ['AP9559', 1, 12],
  ['AP9560', 1, 10],
  ['AP9562', 1, 10],
  ['AP9563', 1, 10],
  ['AP9564', 1, 10],
  ['AP9565', 1, 12],
  ['AP9566', 1, 12],
  ['AP9567', 0, 14],
  ['AP9568', 0, 15],
  ['AP9570', 1, 4],
  ['AP9571A', 1, 10],
  ['AP9572', 0, 15],
  ['SMT1000RMI2UC', 2, 1000],
  ['SMT1200RMJ1U', 1, 1200],
  ['SMT1500RM2U', 2, 1500],
  ['SMT1500RM2UC', 2, 1500],
  ['SMT1500RMI1U', 1, 1500],
  ['SMT1500RMI2U', 2, 1500],
  ['SMT1500RMI2UC', 2, 1500],
  ['SMT1500RMI2UNC', 2, 1500],
  ['SMT2200RM2U', 2, 2200],
  ['SMT2200RM2UNC', 2, 2200],
  ['SMT2200RMI2U', 2, 2200],
  ['SMT2200RMI2UNC', 2, 2200],
  ['SMT3000RM2U', 2, 3000],
  ['SMT3000RM2UC', 2, 3000],
  ['SMT3000RMI2U', 2, 3000],
  ['SMT3000RMI2UC', 2, 3000],
  ['SMT3000RMI2UNC', 2, 3000],
  ['SMT750RMI2U', 2, 750],
  ['SMX1500RM2UNC', 2, 1500],
  ['SMX1500RMI2U', 2, 1500],
  ['SMX3000RMHV2UNC', 2, 3000],
  ['SMX3000RMLV2U', 2, 3000],
  ['SRT1500RMXLI-NC', 2, 1500],
  ['SRT2200RMXLI-NC', 2, 2200],
  ['SRT2200RMXLI', 2, 2200],
  ['SRT3000RMXLI', 2, 3000],
  ['SRT3000RMXLT', 2, 3000],
  ['SRT5KRMXLI', 3, 5000],
  ['SRT5KRMXLT-IEC', 3, 5000],
  ['SRT5KRMXLT', 3, 5000],
  ['SRT5KRMXLW-HW', 3, 5000],
  ['SRT6KRMXLI', 4, 6000],
  ['SRT8KRMXLT', 6, 8000],
];
for (const [sku, rackUnits, rating] of rackPower) {
  const pdu = sku.startsWith('AP');
  const kind = pdu ? 'Rack PDU' : 'UPS';
  const mode = pdu ? (sku.startsWith('AP95') ? 'Basic' : 'Switched')
    : sku.startsWith('SRT') ? 'Online double conversion' : 'Line interactive';
  installGear('Power Management','APC',sku,kind,mode,pdu ? {outlets:rating} : {capacityVA:rating},{
    rackUnits, formLabel:rackUnits ? rackUnits+'RU rack' : 'Vertical 0RU',
    formFactor:rackUnits >= 3 ? '3RU_PLUS' : rackUnits+'RU',
    manufacturerUrl:'https://www.apc.com/us/en/product/'+sku+'/'
  });
}

for (const [kind, models] of [
  ['Power conditioner','M-8x2|M-8Lx|M-8Dx|PL-8C|PL-PLUS C|PL-PLUS DMC|PL-PRO C|PL-PRO DMC'],
  ['Power sequencer','M-8S|CN-1800S|CN-2400S|PS-8R II'],
  ['Voltage regulator','P-1800 AR|P-2400 AR']
]) {
  for (const model of models.split('|')) {
    installGear('Power Management','Furman',model,kind,'AC power',{}, {rackUnits:1,formLabel:'1RU rack',formFactor:'1RU'});
  }
}

for (const [ids,kind,link] of [
  ['ext-110','Transmitter','DTP3'], ['ext-111','Receiver','DTP3'],
  ['ext-112','Transmitter','DTP2'], ['ext-113','Receiver','DTP2'],
  ['cre-76 cre-77 cre-78','Transmitter','DigitalMedia'],
  ['cre-79 cre-80 cre-81','Receiver','DigitalMedia'],
  ['cre-86 cre-88 cre-90 cre-91','Transmitter','HDBaseT'],
  ['cre-87 cre-89 cre-92','Receiver','HDBaseT']
]) regroup(ids,'Video Extenders',kind,link);

for (const item of AV_EQUIPMENT_DB) {
  if (item.id === 'cre-73') Object.assign(item.specialties, {medium:'Copper', distanceM:100});
  item.verifiedOn ??= null;
  item.lifecycle ??= 'Unknown';
  item.datasheet ??= null;
  if (sources[item.manufacturer]) item.manufacturerUrl ??= 'https://' + sources[item.manufacturer] + '/';
}
