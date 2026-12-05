
#include <iostream>
#include <vector>
using namespace std;

// Massivni ekranga chiqarish
void chiqarish(const vector<int>& a) {
    for (int son : a) {
        cout << son << " ";
    }
    cout << endl;
}

// Insertion Sort algoritmi
void insertionSort(vector<int>& a) {
    int n = a.size();

    // Ikkinchi elementdan boshlab tekshiramiz
    for (int i = 1; i < n; i++) {

        int kalit = a[i];
        int j = i - 1;

        // Katta elementlarni bir o'ringa o'ngga suramiz
        while (j >= 0 && a[j] > kalit) {
            a[j + 1] = a[j];
            j--;
        }

        // Kalitni kerakli joyga joylashtiramiz
        a[j + 1] = kalit;

        cout << i << "-bosqich: ";
        chiqarish(a);
    }
}

int main() {
    int n;

    cout << "Massiv elementlari sonini kiriting: ";
    cin >> n;

    if (n <= 0) {
        cout << "Massiv uzunligi musbat bo'lishi kerak!";
        return 0;
    }

    vector<int> a(n);

    cout << "Massiv elementlarini kiriting:\n";

    for (int i = 0; i < n; i++) {
        cin >> a[i];
    }

    cout << "\nBoshlang'ich massiv: ";
    chiqarish(a);

    cout << "\nSaralash jarayoni:\n";
    insertionSort(a);

    cout << "\nSaralangan massiv: ";
    chiqarish(a);

    return 0;
}
