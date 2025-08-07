// Tạo obj Students bằng interface
interface Student {
    name: string;
    age: number;
    email: string;
}
function introduceStudent(student: Student){
    console.log(`Tên tôi là ${student.name}, tôi ${student.age} tuổi và email của tôi là ${student.email}.`);
}
introduceStudent({
    name: "Nguyễn Văn A",
    age: 20,
    email: "nva@gmail.com"
});
