namespace WebApplication2.Models
{
    public class Student
    {
        public int ID { get; set; }
        public string FirstName { get; set; }
        public string LastName { get; set; }
        public string Address { get; set; }
        public int PhoneNumber { get; set; }

        public int? Courseid { get; set; } //  foreign key property for the Course entity

        public Course? Course { get; set; } // relationship property for the Course entity
    }
}
