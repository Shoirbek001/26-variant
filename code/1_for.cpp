
#include <iostream>
using namespace std;

int main() {
    int son, teskari;
    int minglik, yuzlik, onlik, birlik;

    cout << "4 xonali sonlarni qidirish..." << endl;

    // Barcha 4 xonali sonlarni tekshiramiz
    for (son = 1000; son <= 9999; son++) {

        // Sonning raqamlarini ajratib olamiz
        minglik = son / 1000;
        yuzlik = (son / 100) % 10;
        onlik = (son / 10) % 10;
        birlik = son % 10;

        // Raqamlarni teskari tartibda birlashtiramiz
        teskari = birlik * 1000 +
                  onlik * 100 +
                  yuzlik * 10 +
                  minglik;

        // Shartni tekshiramiz
        if (teskari == son * 4) {
            cout << "Topilgan son: " << son << endl;
            cout << "Teskari son: " << teskari << endl;
            cout << son << " * 4 = " << teskari << endl;
        }
    }

    return 0;
}
