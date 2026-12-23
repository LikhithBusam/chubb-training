using System;
using System.Collections.Generic;
using System.Text;

namespace ConsoleApp2.OCP
{
    class ReportService
    {
        //public void Generate(string reportType) { 
        
            //if (reportType == "PDF")
            //{
            //    Console.WriteLine("Generating PDF report");
            //}
            //else if (reportType == "Excel")
            //{
            //    Console.WriteLine("Generating Excel report");
            //}

            //// For adding new functionality, you need to
            //// change this code, which breaks the OCP.

            //else if (reportType == "CSV")
            //{
            //    Console.WriteLine("Generating CSV report");
            //}


            public void GenerateReport(IReport report)
        {
            report.Generate();
        }
        }
    }

    

