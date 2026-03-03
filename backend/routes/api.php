<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Models\SensorData;

// Link ini untuk ESP32 kirim data (Contoh: api/update?suhu=30&suara=50&jarak=10)
Route::get('/update', function (Request $request) {
    return SensorData::create([
        'suhu' => $request->query('suhu'),
        'suara' => $request->query('suara'),
        'jarak' => $request->query('jarak'),
    ]);
});

// Link ini untuk React ambil data buat grafik
Route::get('/data', function () {
    return SensorData::latest()->take(20)->get()->reverse()->values();
});