
using System;

namespace ConsoleApp2
{
    // Interface
    interface IFileStorage
    {
        void Save(string fileName);
        void Delete(string fileName);
    }

    // Local File Storage
    class LocalFileStorage : IFileStorage
    {
        public void Save(string fileName)
        {
            Console.WriteLine("Saving " + fileName + " in Local Storage");
        }

        public void Delete(string fileName)
        {
            Console.WriteLine("Deleting " + fileName + " from Local Storage");
        }
    }

    // Azure File Storage
    class AzureFileStorage : IFileStorage
    {
        public void Save(string fileName)
        {
            Console.WriteLine("Saving " + fileName + " in Azure Storage");
        }

        public void Delete(string fileName)
        {
            Console.WriteLine("Deleting " + fileName + " from Azure Storage");
        }
    }

    // AWS File Storage
    class AwsFileStorage : IFileStorage
    {
        public void Save(string fileName)
        {
            Console.WriteLine("Saving " + fileName + " in AWS Storage");
        }

        public void Delete(string fileName)
        {
            Console.WriteLine("Deleting " + fileName + " from AWS Storage");
        }
    }

    // File Manager
    class FileManager
    {
        // Upload one file
        public void Upload(IFileStorage storage, string fileName)
        {
            storage.Save(fileName);
        }

        // Upload multiple files
        public void Upload(IFileStorage storage, string[] fileNames)
        {
            foreach (string fileName in fileNames)
            {
                storage.Save(fileName);
            }
        }
    }
}
