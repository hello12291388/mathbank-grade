export async function scanImage(file) {
    let ok = false;
    try {
        ok = 'BarcodeDetector' in window && (await window.BarcodeDetector.getSupportedFormats()).includes('qr_code');
    }
    catch { }
    if (!ok)
        throw new Error('이 브라우저는 사진에서 QR을 읽지 못해요. 휴대폰 기본 카메라로 QR을 찍어 주세요.');
    let im;
    try {
        im = await createImageBitmap(file);
    }
    catch {
        throw new Error('이 사진은 열 수 없어요');
    }
    try {
        return (await new window.BarcodeDetector({ formats: ['qr_code'] }).detect(im))[0]?.rawValue || null;
    }
    finally {
        im.close();
    }
}
