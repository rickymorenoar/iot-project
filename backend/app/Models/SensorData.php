<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class SensorData extends Model
{
    use HasFactory;

    // Tambahkan baris ini untuk mengizinkan kolom diisi data
    protected $fillable = ['suhu', 'suara', 'jarak'];
}