<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
   public function up(): void
{
    Schema::create('sensor_data', function (Blueprint $table) {
        $table->id();
        $table->float('suhu');   // Untuk simpan angka suhu
        $table->float('suara');  // Untuk simpan angka suara
        $table->float('jarak');  // Untuk simpan angka jarak
        $table->timestamps();    // Otomatis bikin kolom created_at (waktu data masuk)
    });
}

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('sensor_data');
    }
};
