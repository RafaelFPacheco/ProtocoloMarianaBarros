import { jsPDF } from 'jspdf';

export async function generateCertificate(userName: string) {
  const doc = new jsPDF({
    orientation: 'landscape',
    unit: 'mm',
    format: 'a4'
  });

  // Background - Dark Premium Theme
  doc.setFillColor(21, 29, 42); // bg-[#151D2A]
  doc.rect(0, 0, 297, 210, 'F');

  // Border Primary
  doc.setDrawColor(45, 212, 191); // Teal/Primary
  doc.setLineWidth(2);
  doc.rect(10, 10, 277, 190);

  // Inner Border
  doc.setDrawColor(255, 255, 255);
  doc.setLineWidth(0.5);
  doc.rect(15, 15, 267, 180);

  // Title
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(36);
  doc.setFont('helvetica', 'bold');
  doc.text('LAUDO DE ALTA OFICIAL', 148.5, 50, { align: 'center' });

  // Subtitle
  doc.setTextColor(45, 212, 191);
  doc.setFontSize(16);
  doc.setFont('helvetica', 'normal');
  doc.text('Protocolo Mariana Barros', 148.5, 65, { align: 'center' });

  // Body
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(14);
  doc.text(`Certificamos que o aluno`, 148.5, 95, { align: 'center' });
  
  doc.setFontSize(24);
  doc.setFont('helvetica', 'bold');
  doc.text(userName.toUpperCase(), 148.5, 115, { align: 'center' });

  doc.setFontSize(14);
  doc.setFont('helvetica', 'normal');
  doc.text(`completou com êxito os 30 dias de blindagem pélvica, atingindo`, 148.5, 135, { align: 'center' });
  doc.text(`o nível de Controle Total.`, 148.5, 145, { align: 'center' });

  // Signatures
  doc.setDrawColor(255, 255, 255);
  doc.line(100, 175, 197, 175);
  doc.setFontSize(12);
  doc.text('Dra. Mariana Barros', 148.5, 182, { align: 'center' });
  doc.text('Especialista em Reabilitação Pélvica', 148.5, 188, { align: 'center' });

  // Date
  const date = new Date().toLocaleDateString('pt-BR');
  doc.setFontSize(10);
  doc.text(`Data de Emissão: ${date}`, 275, 195, { align: 'right' });

  doc.save('Laudo_de_Alta_Protocolo.pdf');
}
