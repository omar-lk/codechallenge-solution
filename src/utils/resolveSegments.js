export function resolveSegments(segments, values) {
  return segments
    .map((seg) =>
      seg.type === 'variable' ? values[seg.key] || `[${seg.key}]` : seg.value,
    )
    .join('');
}
