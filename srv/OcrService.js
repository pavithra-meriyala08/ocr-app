import cds from '@sap/cds'

export class OcrService extends cds.ApplicationService { init() {

  const { ocrHeader, ocrItems, DocumentManage } = cds.entities('OcrService')

  this.before (['CREATE', 'UPDATE'], ocrHeader, async (req) => {
    console.log('Before CREATE/UPDATE ocrHeader', req.data)
  })
  this.after ('READ', ocrHeader, async (ocrHeader, req) => {
    console.log('After READ ocrHeader', ocrHeader)
  })
  this.before (['CREATE', 'UPDATE'], ocrItems, async (req) => {
    console.log('Before CREATE/UPDATE ocrItems', req.data)
  })
  this.after ('READ', ocrItems, async (ocrItems, req) => {
    console.log('After READ ocrItems', ocrItems)
  })
  //this.on("", async(req) => {
  //  try{

  //  } catch (error){

  //  }
  //});

  this.after ('READ', DocumentManage, async (DocumentManage, req) => {
    console.log('After READ Documents', DocumentManage)
  })
  
  return super.init()
}}
