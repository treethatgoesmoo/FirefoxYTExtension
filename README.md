# YouTube Sponsor Skipper

A Firefox extension that automatically skips sponsored segments in YouTube videos using the [SponsorBlock](https://sponsor.ajay.app/) community database.

## Features

- **Automatic Sponsor Skipping**: Automatically detects and skips sponsored segments in YouTube videos
- **Multiple Skip Categories**: Support for various segment types including:
  - Sponsors
  - Self-promotion
  - Interaction reminders (like/subscribe)
  - Intros
  - Outros
  - Preview/Recap
  - Off-topic music
- **Customizable Settings**: Enable/disable specific categories and features
- **Visual Notifications**: Optional on-screen notifications when sponsors are skipped
- **Lightweight**: Minimal performance impact on your browsing experience
- **Privacy-Focused**: No data collection, all processing happens locally

## Installation

### From Source (Development)

1. Clone or download this repository
2. Add extension icons:
   - Create or download `icon-48.png` and `icon-96.png`
   - Place them in the `icons/` directory
3. Open Firefox and navigate to `about:debugging`
4. Click "This Firefox" in the left sidebar
5. Click "Load Temporary Add-on"
6. Navigate to the extension directory and select `manifest.json`

The extension will now be loaded temporarily in Firefox. Note that temporary extensions are removed when Firefox is closed.

### Permanent Installation (unsigned)

For personal use, you can:

1. Open `about:config` in Firefox
2. Set `xpinstall.signatures.required` to `false` (not recommended for security)
3. Package the extension: `zip -r youtube-sponsor-skipper.zip * -x "*.git*" -x "icons/generate_icons.sh"`
4. Install the packaged extension

**Note**: For permanent installation on regular Firefox, the extension needs to be signed by Mozilla. For development and personal use, Firefox Developer Edition or Firefox Nightly allow unsigned extensions.

## Usage

### Basic Usage

1. Install the extension following the steps above
2. Navigate to any YouTube video
3. Sponsored segments will be automatically skipped based on community submissions

### Configuring Settings

Click the extension icon in your Firefox toolbar to access settings:

- **Enable Extension**: Turn the extension on/off
- **Auto-Skip Sponsors**: Toggle automatic skipping
- **Show Notifications**: Show/hide skip notifications
- **Skip Categories**: Choose which types of segments to skip

### How It Works

The extension uses the SponsorBlock API to fetch community-submitted timestamps of sponsored segments. When you watch a YouTube video:

1. The extension extracts the video ID from the URL
2. It queries the SponsorBlock API for known sponsored segments
3. While the video plays, it monitors the current playback time
4. When a sponsored segment is detected, the video automatically skips to the end of that segment

## Privacy

This extension:
- Does NOT collect any personal data
- Does NOT track your browsing history
- Only sends video IDs to the SponsorBlock API to fetch segment data
- All processing happens locally in your browser

## Contributing

Contributions are welcome! Feel free to:
- Report bugs
- Suggest new features
- Submit pull requests
- Improve documentation

## Credits

- **SponsorBlock**: This extension relies on the amazing [SponsorBlock](https://sponsor.ajay.app/) project and its community-contributed database
- Built for Firefox using WebExtensions API

## License

MIT License - feel free to use and modify as needed.

## Support

If you encounter any issues:
1. Check that the extension is enabled in the popup
2. Verify that you're on a YouTube video page
3. Check the browser console for any error messages
4. Note that not all videos have sponsored segments in the database

## Disclaimer

This extension is not affiliated with YouTube or Google. It's a community tool that relies on user-submitted data from the SponsorBlock project.
