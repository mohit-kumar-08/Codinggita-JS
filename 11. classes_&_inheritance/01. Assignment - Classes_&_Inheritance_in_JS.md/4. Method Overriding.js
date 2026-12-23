//Q1. Debug the code & Guess the output
// class MediaPlayer {
//     play() {
//         console.log("Playing media...");
//     }
// }
// class VideoPlayer extends MediaPlayer {
//     play {
//         console.log("Playing video with subtitles");
//     }
// }
// const v = new VideoPlayer();
// v.play();

// class MediaPlayer {
//     play() {
//         console.log("Playing media...");
//     }
// }
// class VideoPlayer extends MediaPlayer {
//     play() {
//         console.log("Playing video with subtitles");
//     }
// }
// const v = new VideoPlayer();
// v.play();
//---------------------
// Playing video with subtitles



//Q2. Debug the code & Guess the output
// class NotificationService {
//     send() {
//         console.log("Sending notification");
//     }
// }
// class PushNotification extends NotificationService {
//     send() {
//         super.send;
//         console.log("Push notification delivered");
//     }
// }
// const n = new PushNotification();
// n.send();

// class NotificationService {
//     send() {
//         console.log("Sending notification");
//     }
// }
// class PushNotification extends NotificationService {
//     send() {
//         console.log("Push notification delivered");
//     }
// }
// const n = new PushNotification();
// n.send();



//Q3. Theoretical
// What is method overriding? How can a child class still invoke the parent version of an overridden method? Give a practical reason why overriding is useful.

// When a child class defines a method with the same name as a parent class method, it is called Method Overriding.



//Q4. Practical
// Create a parent class Transport with a method move(). Create child classes Train and Airplane that override move() with their own messages. Create objects of both and call move().

// class Transport {
//     move() {
//         console.log("The train is moving")
//     }
// }
// class Train extends Transport {
//     move() {
//         console.log("The train is moving")   
//     }
// }
// class Airplane {
//     move() {
//         console.log("The plane is flying.")
//     }
// }
// let t1 = new Train()
// let a1 = new Airplane()
// t1.move()
// a1.move()



//Q5. Practical
// Create a parent class Report with a method generate(). Override it in PDFReport and ExcelReport. In both child classes, first call the parent method using super and then print a specific message. Show the output.

// class Report {
//     generate() {
//         console.log("Generating")
//     }
// }
// class PDFReport extends Report {
//     generate() {
//         super.generate()
//         console.log("PDF report is generating.")
//     }
// }
// class ExcelReport extends Report {
//     generate() {
//         super.generate()
//         console.log("Excel report is generating")
//     }
// }
// let pdf1 = new PDFReport()
// let excel1 = new ExcelReport()
// pdf1.generate()
// excel1.generate()
