'use server'

export async function createPdfAction() {
    const { jsPDF } = await import('jspdf')
    const doc = new jsPDF()
    doc.text('Hello world!', 10, 10)
    doc.save('hello-world.pdf')
    // You can now use `pdfData` to save the PDF or send it as a response
}