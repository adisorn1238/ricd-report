import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { CreateReportDto } from './dto/create-report.dto';
import { UpdateReportDto } from './dto/update-report.dto';
import * as puppeteer from 'puppeteer'
import { ReportTestingDto } from './dto/report.dto';
import * as ejs from 'ejs'
import { Report } from './entities/report.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

export type OptionsReportPDFTypes = {
  format?: "A1" | "A3" | "A4" | "A5"
  margin?: { top?: number, left?: number, right?: number, bottom?: number }
  width?: number
  landscape?: boolean
}

@Injectable()
export class ReportService {

  constructor(
  ) { }

  async reportTesting(body: ReportTestingDto) {
    if (body == null) throw new HttpException(`ERROR: [ NO DATA ]`, HttpStatus.NOT_FOUND)
    const _Result = await this.GennarateReport(body, "testing")
    return _Result
  }

  //Nursing Record
  async reportNursing(body: ReportTestingDto) {
    if (body == null) throw new HttpException(`ERROR: [ NO DATA ]`, HttpStatus.NOT_FOUND)
    const _Result = await this.GennarateReport(body, "nursing")
    return _Result
  }

  //Docter Record
  async reportDocter(body: ReportTestingDto) {
    if (body == null) throw new HttpException(`ERROR: [ NO DATA ]`, HttpStatus.NOT_FOUND)
    const _Result = await this.GennarateReport(body, "docter")
    return _Result
  }

  //visitjhos
  async reportVisitjhos(body: ReportTestingDto) {
    if (body == null) throw new HttpException(`ERROR: [ NO DATA ]`, HttpStatus.NOT_FOUND)
    const _Result = await this.GennarateReport(body, "visitjhos")
    return _Result
  }

  GennarateReport = async (body: any, file: string) => {
    const options = { format: 'A4', margin: { top: 10, left: 10, right: 10, bottom: 10 } }
    const htmlContent = await ejs.renderFile(`public/reports/pdf/${file}.ejs`, { data: body }, { async: true })
    const _arge = {
      headless: true,
      args: [
        '--no-sandbox',
        '--disable-web-security',
        '--disable-gpu'
      ]
    }
    try {

      let _PdfBuffer: Buffer
      await this.GennaratePDF(htmlContent, options, _arge, false, (PDF: Buffer) => {
        if (!PDF) throw new HttpException(`ERROR: [ PDF - ${file} ]`, HttpStatus.NOT_FOUND)
        _PdfBuffer = PDF
      })
      return _PdfBuffer

    } catch (e) { console.log(e.message) }
  }

  GennaratePDF = async (html: string, options: object, puppeteerArgs: object, remoteContent: Boolean = true, callback: any) => {

    try {
      let browser: puppeteer.Browser
      puppeteerArgs ? browser = await puppeteer.launch(puppeteerArgs) : browser = await puppeteer.launch({ headless: true, executablePath: '/usr/bin/google-chrome-stable' })
      const page = await browser.newPage()
      if (!options) options = { format: 'A4' }
      if (remoteContent)
        await page.goto('data:text/html;base64,' + Buffer.from(html).toString('base64'), { waitUntil: 'networkidle2' })
      else
        await page.setContent(html)

      await page.pdf(options).then(callback, (err: any) => console.log(err))
      await browser.close()
      // await page.close()

    } catch (e) {
      callback(e, null)
    }
  }
}
