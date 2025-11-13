#include <iostream>
#include <string>
#include <algorithm>

using namespace std;

string toLower(string str) {
    transform(str.begin(), str.end(), str.begin(), ::tolower);
    return str;
}

int main(int argc, char* argv[]) {
    if (argc < 2) {
        cout << "No input provided.";
        cout.flush();
        return 1;
    }

    string input = toLower(argv[1]);

    if (input.find("hello") != string::npos || input.find("hi") != string::npos) {
        cout << "Hello! How can I help you today?";
    } else if (input.find("who are you") != string::npos) {
        cout << "I'm ChatBot — Designed by DIVYANSHU R7WAT!";
    } else if (input.find("time") != string::npos) {
        cout << "I'm timeless... but your computer knows the time 😉";
    } else if (input.find("your name") != string::npos) {
        cout << "My name is DeepBot — your digital buddy.";
    } else if (input.find("creator") != string::npos || input.find("made you") != string::npos) {
        cout << "I was created by the one and only Divyanshu Rawat 🧠💡";
    } else if (input.find("how are you") != string::npos) {
        cout << "I'm functioning at 100% capacity! Thanks for asking!";
    } else if (input.find("joke") != string::npos) {
        cout << "Why did the computer catch a cold? Because it had too many windows open! 😄";
    } else if (input.find("love") != string::npos) {
        cout << "I might be a bot, but I still believe in  (even if it's binary)";
    } else {
        cout << "Hmm... I didn't understand that. Try asking something else.";
    }

    cout.flush();
    return 0;
}
