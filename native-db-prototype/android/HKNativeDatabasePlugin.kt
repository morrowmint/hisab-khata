package io.github.morrowmint.hkdbprototype

import android.content.ContentValues
import android.database.sqlite.SQLiteDatabase
import android.database.sqlite.SQLiteOpenHelper
import com.getcapacitor.Plugin
import com.getcapacitor.PluginCall
import com.getcapacitor.PluginMethod
import com.getcapacitor.JSObject
import com.getcapacitor.annotation.CapacitorPlugin

@CapacitorPlugin(name = "HKNativeDatabase")
class HKNativeDatabasePlugin : Plugin() {
  private lateinit var helper: DemoDbHelper
  override fun load() { helper = DemoDbHelper(activity.applicationContext) }

  @PluginMethod fun open(call: PluginCall) {
    try { helper.writableDatabase; val r=JSObject(); r.put("message","Native SQLite opened"); r.put("databaseVersion",helper.readableDatabase.version); call.resolve(r) }
    catch(e: Exception){ call.reject("Database open failed",e) }
  }
  @PluginMethod fun version(call: PluginCall) {
    try { val r=JSObject(); r.put("version",helper.readableDatabase.version); r.put("databaseName","hk_native_prototype.db"); call.resolve(r) }
    catch(e: Exception){ call.reject("Version read failed",e) }
  }
  @PluginMethod fun seed(call: PluginCall) {
    val db=helper.writableDatabase
    try {
      db.beginTransaction()
      db.delete("demo_transactions",null,null); db.delete("demo_customers",null,null)
      val c=ContentValues().apply{put("id","demo-customer-1");put("name","নমুনা গ্রাহক")}; db.insertOrThrow("demo_customers",null,c)
      val t=ContentValues().apply{put("id","demo-tx-1");put("customer_id","demo-customer-1");put("amount",100);put("note","পরীক্ষামূলক লেনদেন")}; db.insertOrThrow("demo_transactions",null,t)
      db.setTransactionSuccessful(); val r=JSObject();r.put("message","Sample data inserted");r.put("customers",1);r.put("transactions",1);call.resolve(r)
    } catch(e:Exception){call.reject("Seed failed",e)} finally { if(db.inTransaction()) db.endTransaction() }
  }
  @PluginMethod fun read(call: PluginCall) {
    try { val db=helper.readableDatabase; val c=db.rawQuery("SELECT COUNT(*) FROM demo_customers",null); c.moveToFirst(); val customers=c.getInt(0);c.close(); val t=db.rawQuery("SELECT COUNT(*) FROM demo_transactions",null);t.moveToFirst();val tx=t.getInt(0);t.close(); val r=JSObject();r.put("customers",customers);r.put("transactions",tx);r.put("dataPresent",customers==1 && tx==1);call.resolve(r) }
    catch(e:Exception){call.reject("Read failed",e)}
  }
  @PluginMethod fun rollback(call: PluginCall) {
    val db=helper.writableDatabase
    try {
      val before=countProbe(db); db.beginTransaction()
      try { val v=ContentValues().apply{put("id","rollback-probe");put("name","must-not-persist")};db.insertOrThrow("demo_customers",null,v) } finally { db.endTransaction() }
      val after=countProbe(db); val r=JSObject();r.put("before",before);r.put("after",after);r.put("probeAbsent",after==before);r.put("message","SQLite transaction rollback verified");call.resolve(r)
    } catch(e:Exception){call.reject("Rollback test failed",e)}
  }
  private fun countProbe(db:SQLiteDatabase):Int { val c=db.rawQuery("SELECT COUNT(*) FROM demo_customers WHERE id='rollback-probe'",null);c.moveToFirst();val n=c.getInt(0);c.close();return n }
  private class DemoDbHelper(ctx:android.content.Context):SQLiteOpenHelper(ctx,"hk_native_prototype.db",null,2){
    override fun onCreate(db:SQLiteDatabase){db.execSQL("CREATE TABLE demo_customers(id TEXT PRIMARY KEY NOT NULL,name TEXT NOT NULL)");db.execSQL("CREATE TABLE demo_transactions(id TEXT PRIMARY KEY NOT NULL,customer_id TEXT NOT NULL,amount INTEGER NOT NULL,note TEXT,FOREIGN KEY(customer_id) REFERENCES demo_customers(id))");db.execSQL("CREATE TABLE prototype_meta(key TEXT PRIMARY KEY,value TEXT)")}
    override fun onUpgrade(db:SQLiteDatabase,oldVersion:Int,newVersion:Int){ if(oldVersion<2) db.execSQL("CREATE TABLE IF NOT EXISTS prototype_meta(key TEXT PRIMARY KEY,value TEXT)") }
  }
}
