/**
 * Image slicer - divide capturas en secciones
 * Usa sharp para procesamiento de imágenes
 */

export async function sliceImage(
  buffer: Buffer,
  _startY: number,
  _width: number,
  _endY: number
): Promise<Buffer> {
  // Stub implementation - será implementado con sharp en fase 3
  // sharp(buffer).extract({ left: 0, top: _startY, width, height: _endY - _startY }).png()
  return buffer;
}
