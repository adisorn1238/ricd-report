import { Controller, Get, Post, Body, Patch, Param, Delete, Header, Res, HttpStatus } from '@nestjs/common';
import { ReportService } from './report.service';
import { CreateReportDto } from './dto/create-report.dto';
import { UpdateReportDto } from './dto/update-report.dto';
import { ReportTestingDto } from './dto/report.dto';
import { Response } from 'express'

@Controller('report')
export class ReportController {
  constructor(private readonly reportService: ReportService) { }

  @Header('Content-Type', 'application/pdf')
  @Header('Content-Disposition', 'attachment')
  @Post('testing')
  async reportTesting(@Body() body: ReportTestingDto, @Res() res: Response) {
    const Result = await this.reportService.reportTesting(body);
    res.status(HttpStatus.OK).send(Result)
  }

  //Nursing Record
  @Header('Content-Type', 'application/pdf')
  @Header('Content-Disposition', 'attachment')
  @Post('nursing')
  async reportNursing(@Body() body: ReportTestingDto, @Res() res: Response) {
    const Result = await this.reportService.reportNursing(body);
    res.status(HttpStatus.OK).send(Result)
  }

  //Doctor Record
  @Header('Content-Type', 'application/pdf')
  @Header('Content-Disposition', 'attachment')
  @Post('doctor')
  async reportDoctor(@Body() body: ReportTestingDto, @Res() res: Response) {
    const Result = await this.reportService.reportDoctor(body);
    res.status(HttpStatus.OK).send(Result)
  }

  //visitjhos
  @Header('Content-Type', 'application/pdf')
  @Header('Content-Disposition', 'attachment')
  @Post('visitjhos')
  async reportVisitjhos(@Body() body: ReportTestingDto, @Res() res: Response) {
    const Result = await this.reportService.reportVisitjhos(body);
    res.status(HttpStatus.OK).send(Result)
  }
}
