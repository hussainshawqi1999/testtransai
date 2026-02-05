// Parse SRT subtitle format
function parseSRT(srtContent) {
  const entries = [];
  
  // Split by double newlines (subtitle blocks)
  const blocks = srtContent.trim().split(/\n\s*\n/);

  for (const block of blocks) {
    const lines = block.trim().split('\n');
    
    if (lines.length < 3) continue;

    // Parse entry
    const id = parseInt(lines[0]);
    const timeLine = lines[1];
    const text = lines.slice(2).join('\n');

    // Parse timecodes
    const timeMatch = timeLine.match(/(\d{2}:\d{2}:\d{2},\d{3})\s*-->\s*(\d{2}:\d{2}:\d{2},\d{3})/);
    
    if (timeMatch) {
      entries.push({
        id: id,
        startTime: timeMatch[1],
        endTime: timeMatch[2],
        text: text.trim()
      });
    }
  }

  return entries;
}

// Convert entries back to SRT format
function stringifySRT(entries) {
  const blocks = entries.map(entry => {
    return `${entry.id}
${entry.startTime} --> ${entry.endTime}
${entry.text}`;
  });

  return blocks.join('\n\n') + '\n';
}

// Convert SRT to VTT format (for Stremio)
function srtToVTT(srtContent) {
  // Replace comma with dot in timecodes
  const vttContent = srtContent.replace(/(\d{2}:\d{2}:\d{2}),(\d{3})/g, '$1.$2');
  
  // Add VTT header
  return 'WEBVTT\n\n' + vttContent;
}

module.exports = {
  parseSRT,
  stringifySRT,
  srtToVTT
};
